import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

interface Solution {
  code: string;
  language: string;
  output: string;
  submissionId: string;
  userId: string;
  timestamp: number;
}

interface EvaluationScore {
  submissionId: string;
  score: number;
  reasoning: string;
  codeQuality: number;
  efficiency: number;
  readability: number;
  correctness: number;
}

interface ComparisonResult {
  solutions: EvaluationScore[];
  bestSolution: string;
  recommendations: string;
  overallInsights: string;
}

class RAGEvaluatorService {
  /**
   * Evaluate a single solution
   */
  async evaluateSolution(
    code: string,
    language: string,
    output: string,
    testCases?: string[]
  ): Promise<Omit<EvaluationScore, "submissionId">> {
    try {
      const systemPrompt = `You are an expert code reviewer. Evaluate the following ${language} code on multiple dimensions.
Return a JSON object with:
- score: overall score (0-100)
- reasoning: detailed explanation of the evaluation
- codeQuality: score for code quality (0-100)
- efficiency: score for time/space efficiency (0-100)
- readability: score for readability and maintainability (0-100)
- correctness: score for correctness of logic (0-100)`;

      const userPrompt = `Evaluate this ${language} code:\n\n${code}\n\nOutput:\n${output}${
        testCases ? `\n\nTest Cases:\n${testCases.join("\n")}` : ""
      }`;

      const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;
      
      const response = await model.generateContent(fullPrompt);
      const content = response.response.text();
      if (!content) throw new Error("No response from Gemini");

      // Extract JSON from response with better error handling
      let result;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          console.warn("Could not find JSON in response, using defaults");
          throw new Error("Invalid JSON in response");
        }
        result = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.warn("JSON parse error:", parseError, "Using default values");
        result = {};
      }

      return {
        score: Math.min(Math.max(result.score || 70, 0), 100),
        reasoning: (result.reasoning || "Evaluation complete").substring(0, 300), // Limit reasoning to 300 chars
        codeQuality: Math.min(Math.max(result.codeQuality || 70, 0), 100),
        efficiency: Math.min(Math.max(result.efficiency || 70, 0), 100),
        readability: Math.min(Math.max(result.readability || 70, 0), 100),
        correctness: Math.min(Math.max(result.correctness || 70, 0), 100),
      };
    } catch (error) {
      console.error("❌ Error evaluating solution:", error);
      return {
        score: 50,
        reasoning: "Evaluation encountered an issue but analysis was attempted",
        codeQuality: 50,
        efficiency: 50,
        readability: 50,
        correctness: 50,
      };
    }
  }

  /**
   * Evaluate a solution against an AI-generated optimal solution
   */
  async evaluateAgainstOptimal(
    code: string,
    language: string,
    output: string
  ): Promise<{
    score: number;
    reasoning: string;
    optimalCode: string;
  }> {
    try {
      const systemPrompt = `You are an expert code reviewer and competitive programmer.
A user has submitted code in ${language}. Since there is no explicit problem description, first infer what problem the user is trying to solve based on their code and output.
Then, generate the OPTIMAL solution for this inferred problem in ${language}.
Finally, compare the user's code against your optimal solution and assign an overall score out of 100.
Provide detailed reasoning explaining why their score is what it is (what they missed, what is inefficient, or praise if it's perfect).

Return ONLY a valid JSON object strictly matching this format:
{
  "score": 100,
  "reasoning": "Detailed explanation...",
  "optimalCode": "code here..."
}`;

      const userPrompt = `Evaluate this ${language} code:\n\n${code}\n\nOutput of their code:\n${output}`;

      const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;
      
      const response = await model.generateContent(fullPrompt);
      const content = response.response.text();
      if (!content) throw new Error("No response from Gemini");

      // Extract JSON from response with robust error handling
      let result;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          throw new Error("Invalid JSON in response");
        }
        result = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.warn("JSON parse error in evaluateAgainstOptimal:", parseError);
        result = {
          score: 50,
          reasoning: "Could not parse optimal solution evaluation",
          optimalCode: "// Unable to generate optimal code"
        };
      }

      return {
        score: Math.min(Math.max(result.score || 50, 0), 100),
        reasoning: (result.reasoning || "Could not generate reasoning.").substring(0, 300),
        optimalCode: (result.optimalCode || "// Optimal code not provided").substring(0, 500),
      };
    } catch (error) {
      console.error("❌ Error evaluating against optimal:", error);
      return {
        score: 0,
        reasoning: "Error during evaluation against optimal solution.",
        optimalCode: "// Error generating optimal solution",
      };
    }
  }

  /**
   * Compare multiple solutions and provide comparative analysis
   */
  async compareSolutions(solutions: Solution[]): Promise<ComparisonResult> {
    if (solutions.length === 0) {
      return {
        solutions: [],
        bestSolution: "",
        recommendations: "No solutions to compare",
        overallInsights: "",
      };
    }

    try {
      // Evaluate each solution
      const evaluatedSolutions: EvaluationScore[] = [];

      for (const solution of solutions) {
        const evaluation = await this.evaluateSolution(
          solution.code,
          solution.language,
          solution.output
        );
        evaluatedSolutions.push({
          submissionId: solution.submissionId,
          ...evaluation,
        });
      }

      // Find best solution
      const bestSolution = evaluatedSolutions.reduce((prev, current) =>
        prev.score > current.score ? prev : current
      );

      // Generate comparative analysis
      const comparativePrompt = `You are analyzing multiple solutions to the same problem.

${evaluatedSolutions
  .map(
    (sol, idx) => `
Solution ${idx + 1} (ID: ${sol.submissionId.slice(0, 8)}...):
- Overall Score: ${sol.score}/100
- Code Quality: ${sol.codeQuality}/100
- Efficiency: ${sol.efficiency}/100
- Readability: ${sol.readability}/100
- Correctness: ${sol.correctness}/100
- Reasoning: ${sol.reasoning}
`
  )
  .join("\n")}

Please provide:
1. A brief comparison of all solutions
2. Key differences and trade-offs
3. Recommendations for improvement
4. Code patterns worth noting

Format as JSON with keys: comparison, differences, recommendations, patterns`;

      const systemContent = "You are an expert code analyst providing comparative analysis.";
      const fullPrompt = `${systemContent}\n\n${comparativePrompt}`;
      
      const response = await model.generateContent(fullPrompt);
      const content = response.response.text();
      if (!content) throw new Error("No response from Gemini");

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const analysisResult = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

      return {
        solutions: evaluatedSolutions,
        bestSolution: bestSolution.submissionId,
        recommendations: (analysisResult.recommendations || "See detailed scores").substring(0, 300),
        overallInsights: (analysisResult.comparison || "Analysis complete").substring(0, 300),
      };
    } catch (error) {
      console.error("Error comparing solutions:", error);
      return {
        solutions: [],
        bestSolution: "",
        recommendations: "Error during comparison",
        overallInsights: "Failed to compare solutions",
      };
    }
  }

  /**
   * Get detailed comparison between two specific solutions
   */
  async compareTwo(solution1: Solution, solution2: Solution): Promise<{
    winner: string;
    score1: number;
    score2: number;
    analysis: string;
  }> {
    try {
      const eval1 = await this.evaluateSolution(
        solution1.code,
        solution1.language,
        solution1.output
      );
      const eval2 = await this.evaluateSolution(
        solution2.code,
        solution2.language,
        solution2.output
      );

      const comparisonPrompt = `Compare these two solutions:

Solution 1:
Language: ${solution1.language}
Code Quality: ${eval1.codeQuality}/100
Efficiency: ${eval1.efficiency}/100
Readability: ${eval1.readability}/100
Correctness: ${eval1.correctness}/100

Solution 2:
Language: ${solution2.language}
Code Quality: ${eval2.codeQuality}/100
Efficiency: ${eval2.efficiency}/100
Readability: ${eval2.readability}/100
Correctness: ${eval2.correctness}/100

Provide a brief analysis of which is better and why.`;

      const systemContent = "You are comparing two code solutions objectively.";
      const fullPrompt = `${systemContent}\n\n${comparisonPrompt}`;
      
      const response = await model.generateContent(fullPrompt);
      const analysis = (response.response.text() || "").substring(0, 500); // Limit to 500 chars
      const winner =
        eval1.score > eval2.score
          ? solution1.submissionId
          : solution2.submissionId;

      return {
        winner,
        score1: eval1.score,
        score2: eval2.score,
        analysis: analysis.trim(),
      };
    } catch (error) {
      console.error("Error in pairwise comparison:", error);
      return {
        winner: "",
        score1: 0,
        score2: 0,
        analysis: "Error during comparison",
      };
    }
  }

  /**
   * Comprehensive evaluation with comparative analysis against optimal solution
   * Returns detailed reasoning on strengths, weaknesses, and improvement suggestions
   */
  async evaluateWithDetailedComparison(
    code: string,
    language: string,
    output: string,
    testCases?: string[]
  ): Promise<{
    userScore: number;
    userEvaluation: Omit<EvaluationScore, "submissionId">;
    optimalScore: number;
    optimalCode: string;
    scoreDifference: number;
    strengths: string[];
    weaknesses: string[];
    improvementSuggestions: string[];
    comparisonReasoning: string;
    bestPractices: string[];
    scoreBreakdown: {
      category: string;
      userScore: number;
      optimalScore: number;
      difference: number;
      feedback: string;
    }[];
  }> {
    try {
      // First, evaluate the user's code
      const userEvaluation = await this.evaluateSolution(
        code,
        language,
        output,
        testCases
      );

      // Get optimal solution
      const optimalResult = await this.evaluateAgainstOptimal(
        code,
        language,
        output
      );

      // Now get detailed comparative analysis
      const systemPrompt = `You are an expert code reviewer and mentor. Analyze the user's code and compare it with an optimal solution.
Return a comprehensive JSON object with the following structure:
{
  "strengths": ["list of 3-5 things the user did well"],
  "weaknesses": ["list of 3-5 areas for improvement"],
  "improvementSuggestions": ["specific, actionable suggestions (5-7 items)"],
  "comparisonReasoning": "detailed explanation of why the optimal solution is better (2-3 paragraphs)",
  "bestPractices": ["important patterns and best practices from the optimal solution"],
  "scoreBreakdown": [
    {
      "category": "Code Quality",
      "userScore": 75,
      "optimalScore": 95,
      "feedback": "explanation of the difference"
    },
    ... (for all 4 categories: Code Quality, Efficiency, Readability, Correctness)
  ]
}`;

      const userPrompt = `Compare this user's ${language} code with the optimal solution.

USER'S CODE:
${code}

USER'S OUTPUT:
${output}

OPTIMAL CODE:
${optimalResult.optimalCode}

USER'S SCORES:
- Overall: ${userEvaluation.score}/100
- Code Quality: ${userEvaluation.codeQuality}/100
- Efficiency: ${userEvaluation.efficiency}/100
- Readability: ${userEvaluation.readability}/100
- Correctness: ${userEvaluation.correctness}/100

OPTIMAL SCORES:
- Overall: ${optimalResult.score}/100

Provide detailed comparative analysis to help the user improve.`;

      const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;
      
      const response = await model.generateContent(fullPrompt);
      const content = response.response.text();
      if (!content) throw new Error("No response from Gemini");

      // Extract JSON from response with robust error handling
      let analysis;
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          throw new Error("Invalid JSON in response");
        }
        analysis = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        console.warn("JSON parse error in detailed comparison:", parseError);
        analysis = {
          strengths: ["Code submission received"],
          weaknesses: ["Unable to parse detailed analysis"],
          improvementSuggestions: ["Review the code for potential optimizations"],
          comparisonReasoning: "Analysis encountered parsing issues but evaluation continues",
          bestPractices: ["Follow language best practices"],
          scoreBreakdown: []
        };
      }

      // Get optimal evaluation metrics for comparison
      const optimalEvaluation = await this.evaluateSolution(
        optimalResult.optimalCode,
        language,
        output,
        testCases
      );

      return {
        userScore: userEvaluation.score,
        userEvaluation,
        optimalScore: optimalResult.score,
        optimalCode: optimalResult.optimalCode.substring(0, 500),
        scoreDifference: optimalResult.score - userEvaluation.score,
        strengths: analysis.strengths?.map((s: string) => s.substring(0, 150)) || [],
        weaknesses: analysis.weaknesses?.map((w: string) => w.substring(0, 150)) || [],
        improvementSuggestions: analysis.improvementSuggestions?.map((s: string) => s.substring(0, 200)) || [],
        comparisonReasoning: (analysis.comparisonReasoning || "").substring(0, 400),
        bestPractices: analysis.bestPractices?.map((p: string) => p.substring(0, 150)) || [],
        scoreBreakdown: analysis.scoreBreakdown || [
          {
            category: "Code Quality",
            userScore: userEvaluation.codeQuality,
            optimalScore: optimalEvaluation.codeQuality,
            difference: optimalEvaluation.codeQuality - userEvaluation.codeQuality,
            feedback: "See detailed analysis above",
          },
          {
            category: "Efficiency",
            userScore: userEvaluation.efficiency,
            optimalScore: optimalEvaluation.efficiency,
            difference: optimalEvaluation.efficiency - userEvaluation.efficiency,
            feedback: "See detailed analysis above",
          },
          {
            category: "Readability",
            userScore: userEvaluation.readability,
            optimalScore: optimalEvaluation.readability,
            difference: optimalEvaluation.readability - userEvaluation.readability,
            feedback: "See detailed analysis above",
          },
          {
            category: "Correctness",
            userScore: userEvaluation.correctness,
            optimalScore: optimalEvaluation.correctness,
            difference: optimalEvaluation.correctness - userEvaluation.correctness,
            feedback: "See detailed analysis above",
          },
        ],
      };
    } catch (error) {
      console.error("❌ Error in detailed comparison:", error);
      return {
        userScore: 50,
        userEvaluation: {
          score: 50,
          reasoning: "Evaluation encountered an issue",
          codeQuality: 50,
          efficiency: 50,
          readability: 50,
          correctness: 50,
        },
        optimalScore: 0,
        optimalCode: "// Error generating optimal solution",
        scoreDifference: 0,
        strengths: [],
        weaknesses: [],
        improvementSuggestions: [],
        comparisonReasoning: "An error occurred during analysis",
        bestPractices: [],
        scoreBreakdown: [],
      };
    }
  }
}

export default new RAGEvaluatorService();
