import { GoogleGenerativeAI } from "@google/generative-ai";

// Verify API key is set
if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠️ WARNING: GEMINI_API_KEY is not set in environment variables");
  console.warn("AI features will not work without a valid Gemini API key");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export class AIService {
  // Get code suggestions/completions
  static async getSuggestion(code: string, language: string): Promise<string> {
    try {
      console.log(`🤖 Getting suggestion for ${language} code (${code.length} chars)`);
      
      const prompt = `You are an expert pair programmer in ${language}. Your role is to GUIDE and HELP, not to give complete solutions. 
      
      Analyze this code and provide HINTS and GUIDANCE to improve it:
      - Ask questions that make the user think about what they're trying to do
      - Point out potential issues without giving the fix
      - Suggest an APPROACH or METHODOLOGY to solve the problem
      - Never provide complete working code - instead guide them to discover the solution
      
      Keep your response concise and conversational, like you're thinking through it together.
      
      Code:\n${code}`;
      
      const result = await model.generateContent(prompt);
      const suggestion = result.response.text() || "No suggestion available";
      console.log(`✅ Suggestion retrieved: ${suggestion.substring(0, 50)}...`);
      
      // Clean and format the output
      const cleanSuggestion = suggestion.trim();
      return `💡 **Pair Programmer Suggestion:**\n${cleanSuggestion}`;
    } catch (error) {
      console.error("❌ Error getting suggestion:", error);
      throw new Error(`Failed to get AI suggestion: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Explain the code
  static async explainCode(code: string, language: string): Promise<string> {
    try {
      console.log(`🤖 Explaining ${language} code (${code.length} chars)`);
      
      const prompt = `You are an expert code educator. Explain the following ${language} code in simple, clear terms. Focus on what the code does and why it does it. Keep it concise (max 200 words).\n\nCode:\n${code}`;
      
      const result = await model.generateContent(prompt);
      const explanation = result.response.text() || "Unable to explain code";
      console.log(`✅ Explanation generated: ${explanation.substring(0, 50)}...`);
      
      // Clean and format
      const cleanExplanation = explanation.trim();
      return `📖 **Code Explanation:**\n${cleanExplanation}`;
    } catch (error) {
      console.error("❌ Error explaining code:", error);
      throw new Error(`Failed to explain code: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Find potential bugs
  static async findBugs(code: string, language: string): Promise<string> {
    try {
      console.log(`🤖 Finding bugs in ${language} code (${code.length} chars)`);
      
      const prompt = `You are an expert code reviewer. Analyze the following ${language} code for potential bugs, issues, and improvements. Format your response as a numbered list with brief descriptions. Keep it concise.\n\nCode:\n${code}`;
      
      const result = await model.generateContent(prompt);
      const bugs = result.response.text() || "No issues found";
      console.log(`✅ Bug analysis complete: ${bugs.substring(0, 50)}...`);
      
      // Clean and format
      const cleanBugs = bugs.trim();
      if (cleanBugs.toLowerCase() === "no issues found" || cleanBugs.length === 0) {
        return "🟢 **No Issues Found** - Code looks clean!";
      }
      return `🐛 **Potential Issues:**\n${cleanBugs}`;
    } catch (error) {
      console.error("❌ Error finding bugs:", error);
      throw new Error(`Failed to analyze code for bugs: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Get code review and suggestions
  static async codeReview(code: string, language: string): Promise<string> {
    try {
      console.log(`🤖 Reviewing ${language} code (${code.length} chars)`);
      
      const prompt = `You are a pair programmer doing a code review. Instead of just pointing out issues, GUIDE the developer to improve.
      
      Review this code and provide:
      1. Questions that make them think about their approach (e.g., "Have you considered edge cases?")
      2. Suggestions for improvement with reasoning BEHIND each suggestion
      3. Learning opportunities - explain WHY a practice is better
      4. Hints about best practices without making the changes for them
      
      Focus on TEACHING and GUIDING, not dictating solutions. Make them think about:
      - Performance implications of their choices
      - Code readability and maintainability
      - Best practices and patterns
      - Edge cases and error handling
      
      Keep responses concise and actionable (max 200 words).\n\nCode:\n${code}`;
      
      const result = await model.generateContent(prompt);
      const review = result.response.text() || "No review available";
      console.log(`✅ Code review complete: ${review.substring(0, 50)}...`);
      
      // Clean and format
      const cleanReview = review.trim();
      return `⭐ **Pair Programming Review:**\n${cleanReview}`;
    } catch (error) {
      console.error("❌ Error reviewing code:", error);
      throw new Error(`Failed to review code: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Stream code completion (ideal for real-time suggestions)
  static async streamCompletion(
    code: string,
    language: string
  ): Promise<string> {
    try {
      console.log(`🤖 Completing ${language} code (${code.length} chars)`);
      
      const prompt = `You are a pair programmer helping someone learn ${language}. 
      
      Instead of completing their code directly, analyze what they're trying to do and:
      1. Ask guiding questions about their intent
      2. Suggest the NEXT STEP they should think about (without giving the answer)
      3. Explain the APPROACH or PATTERN they should follow
      4. Provide hints about what to consider
      
      IMPORTANT: Do NOT provide complete working code. Help them learn by guiding them.
      
      Incomplete code:\n${code}`;
      
      const result = await model.generateContent(prompt);
      const completion = result.response.text() || "Unable to complete code";
      console.log(`✅ Code completion guidance provided: ${completion.substring(0, 50)}...`);
      
      // Clean and format
      const cleanCompletion = completion.trim();
      return `✏️ **Next Steps (Guided Learning):**\n${cleanCompletion}`;
    } catch (error) {
      console.error("❌ Error completing code:", error);
      throw new Error(`Failed to complete code: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Ask AI a general question about code
  static async askQuestion(question: string, code?: string): Promise<string> {
    try {
      console.log(`🤖 Processing question: "${question.substring(0, 30)}..."`);
      
      const userContent = code
        ? `Code:\n${code}\n\nQuestion: ${question}`
        : question;

      const prompt = `You are a pair programmer helping someone learn and solve problems. Your goal is to GUIDE and TEACH, not to just give answers.
      
      Respond to this question by:
      1. Asking clarifying questions about what they're trying to achieve
      2. Guiding them through the THINKING PROCESS
      3. Suggesting APPROACHES or PATTERNS to consider
      4. Providing HINTS without giving complete solutions
      5. Encouraging them to THINK THROUGH the problem themselves
      
      IMPORTANT RULES:
      - Do NOT provide complete code solutions
      - Do NOT just answer their question directly
      - Help them LEARN and UNDERSTAND by guiding their thinking
      - Act like you're thinking through it together with them
      
      Keep your response conversational and encouraging (max 250 words).
      
      ${userContent}`;
      
      const result = await model.generateContent(prompt);
      const answer = result.response.text() || "Unable to answer";
      console.log(`✅ Question answered: ${answer.substring(0, 50)}...`);
      
      // Clean and format
      const cleanAnswer = answer.trim();
      return `💬 **Pair Programming Help:**\n${cleanAnswer}`;
    } catch (error) {
      console.error("❌ Error answering question:", error);
      throw new Error(`Failed to process question: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export default AIService;
