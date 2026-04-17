import "dotenv/config";
import express, { Request, Response } from "express";
import { createClient } from "redis";
import cors from "cors";
import AIService from "./services/aiService";
import RAGEvaluatorService from "./services/ragEvaluatorService";

const app = express();
app.use(express.json());
app.use(cors());

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST || "redis",
    port: parseInt(process.env.REDIS_PORT || "6379"),
  },
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

app.post("/submit", async (req: Request, res: Response) => {
  const { code, language, roomId, input } = req.body;
  const submissionId = `submission-${Date.now()}-${roomId}`;

  console.log(`Received submission from room ${roomId}`);

  try {
    // Push submission to Redis
    await redisClient.lPush(
      "problems",
      JSON.stringify({ code, language, roomId, submissionId, input })
    );

    console.log(
      `Submission pushed to Redis for: ${roomId}  and problem id: ${submissionId}`
    );

    res.status(200).send("Submission received and stored");
  } catch (error) {
    console.log(error);
    res.status(500).send("Failed to store submission");
  }
});

// AI Pair Coder Endpoints

// Get code suggestion/completion
app.post("/ai/suggestion", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        error: "Code and language are required",
      });
      return;
    }

    const suggestion = await AIService.getSuggestion(code, language);
    res.status(200).json({ suggestion });
  } catch (error: any) {
    console.error("AI Suggestion Error:", error);
    res.status(500).json({
      error: error.message || "Failed to get suggestion",
    });
  }
});

// Explain code
app.post("/ai/explain", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        error: "Code and language are required",
      });
      return;
    }

    const explanation = await AIService.explainCode(code, language);
    res.status(200).json({ explanation });
  } catch (error: any) {
    console.error("AI Explain Error:", error);
    res.status(500).json({
      error: error.message || "Failed to explain code",
    });
  }
});

// Find bugs
app.post("/ai/bugs", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        error: "Code and language are required",
      });
      return;
    }

    const bugs = await AIService.findBugs(code, language);
    res.status(200).json({ bugs });
  } catch (error: any) {
    console.error("AI Bugs Error:", error);
    res.status(500).json({
      error: error.message || "Failed to find bugs",
    });
  }
});

// Code review
app.post("/ai/review", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        error: "Code and language are required",
      });
      return;
    }

    const review = await AIService.codeReview(code, language);
    res.status(200).json({ review });
  } catch (error: any) {
    console.error("AI Review Error:", error);
    res.status(500).json({
      error: error.message || "Failed to review code",
    });
  }
});

// Code completion
app.post("/ai/complete", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        error: "Code and language are required",
      });
      return;
    }

    const completion = await AIService.streamCompletion(code, language);
    res.status(200).json({ completion });
  } catch (error: any) {
    console.error("AI Complete Error:", error);
    res.status(500).json({
      error: error.message || "Failed to complete code",
    });
  }
});

// General AI question
app.post("/ai/ask", async (req: Request, res: Response): Promise<void> => {
  try {
    const { question, code } = req.body;

    if (!question) {
      res.status(400).json({
        error: "Question is required",
      });
      return;
    }

    const answer = await AIService.askQuestion(question, code);
    res.status(200).json({ answer });
  } catch (error: any) {
    console.error("AI Ask Error:", error);
    res.status(500).json({
      error: error.message || "Failed to process question",
    });
  }
});

// ==================== RAG EVALUATOR ENDPOINTS ====================

// Store submission for later evaluation
app.post("/api/submissions/:roomId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;
    const { code, language, input, output, submissionId, userId } = req.body;

    if (!code || !language || !submissionId) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const submission = {
      code,
      language,
      input: input || "",
      output: output || "",
      submissionId,
      userId,
      timestamp: Date.now(),
    };

    // Store in Redis as a hash set
    await redisClient.hSet(
      `submissions:${roomId}`,
      submissionId,
      JSON.stringify(submission)
    );

    res.status(200).json({ success: true, submissionId });
  } catch (error: any) {
    console.error("Error storing submission:", error);
    res.status(500).json({ error: error.message || "Failed to store submission" });
  }
});

// Get all submissions for a room
app.get("/api/submissions/:roomId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;

    const submissions = await redisClient.hGetAll(`submissions:${roomId}`);
    
    const parsed = Object.entries(submissions).map(([id, data]) => ({
      submissionId: id,
      ...JSON.parse(data),
    }));

    res.status(200).json({ submissions: parsed });
  } catch (error: any) {
    console.error("Error fetching submissions:", error);
    res.status(500).json({ error: error.message || "Failed to fetch submissions" });
  }
});

// Evaluate against optimal solution
app.post("/api/evaluate-optimal", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language, output } = req.body;

    if (!code || !language) {
      res.status(400).json({ error: "Code and language are required" });
      return;
    }

    const evaluation = await RAGEvaluatorService.evaluateAgainstOptimal(
      code,
      language,
      output || ""
    );

    res.status(200).json({
      success: true,
      evaluation,
    });
  } catch (error: any) {
    console.error("Error evaluating against optimal:", error);
    res.status(500).json({ error: error.message || "Evaluation failed" });
  }
});

// Evaluate single submission
app.post("/api/evaluate", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language, output } = req.body;

    if (!code || !language) {
      res.status(400).json({ error: "Code and language are required" });
      return;
    }

    const evaluation = await RAGEvaluatorService.evaluateSolution(
      code,
      language,
      output || ""
    );

    res.status(200).json({
      success: true,
      evaluation,
    });
  } catch (error: any) {
    console.error("Error evaluating solution:", error);
    res.status(500).json({ error: error.message || "Evaluation failed" });
  }
});

// Comprehensive evaluation with detailed comparison against optimal solution
app.post("/api/evaluate-comprehensive", async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language, output, testCases } = req.body;

    if (!code || !language) {
      res.status(400).json({ error: "Code and language are required" });
      return;
    }

    const comprehensiveEvaluation = await RAGEvaluatorService.evaluateWithDetailedComparison(
      code,
      language,
      output || "",
      testCases
    );

    res.status(200).json({
      success: true,
      evaluation: comprehensiveEvaluation,
    });
  } catch (error: any) {
    console.error("Error in comprehensive evaluation:", error);
    res.status(500).json({ error: error.message || "Comprehensive evaluation failed" });
  }
});

// Compare multiple submissions
app.post("/api/compare-solutions", async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId, submissionIds } = req.body;

    if (!roomId || !submissionIds || submissionIds.length === 0) {
      res.status(400).json({ error: "roomId and submissionIds are required" });
      return;
    }

    // Fetch submissions from Redis
    const allSubmissions = await redisClient.hGetAll(`submissions:${roomId}`);
    
    const selectedSolutions = submissionIds
      .map((id: string) => {
        const data = allSubmissions[id];
        return data ? JSON.parse(data) : null;
      })
      .filter((s: any) => s !== null);

    if (selectedSolutions.length === 0) {
      res.status(400).json({ error: "No valid submissions found" });
      return;
    }

    const comparison = await RAGEvaluatorService.compareSolutions(selectedSolutions);

    // Store evaluation result
    const evaluationId = `eval-${Date.now()}-${roomId}`;
    await redisClient.hSet(
      `evaluations:${roomId}`,
      evaluationId,
      JSON.stringify({
        ...comparison,
        timestamp: Date.now(),
        submissionIds,
      })
    );

    res.status(200).json({
      success: true,
      evaluationId,
      ...comparison,
    });
  } catch (error: any) {
    console.error("Error comparing solutions:", error);
    res.status(500).json({ error: error.message || "Comparison failed" });
  }
});

// Get evaluation history
app.get("/api/evaluations/:roomId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId } = req.params;

    const evaluations = await redisClient.hGetAll(`evaluations:${roomId}`);
    
    const parsed = Object.entries(evaluations).map(([id, data]) => ({
      evaluationId: id,
      ...JSON.parse(data),
    }));

    res.status(200).json({ evaluations: parsed });
  } catch (error: any) {
    console.error("Error fetching evaluations:", error);
    res.status(500).json({ error: error.message || "Failed to fetch evaluations" });
  }
});

// ==================== END RAG EVALUATOR ENDPOINTS ====================

async function main() {
  try {
    // Connect to Redis BEFORE starting the server
    await redisClient.connect();
    console.log("✅ Redis Client Connected");

    // Now start the server after Redis is connected
    const server = app.listen(3000, '0.0.0.0', () => {
      console.log("✅ Express Server Listening on port 3000");
      console.log("✅ AI Pair Coder endpoints ready");
      console.log("✅ RAG Evaluator endpoints ready");
    });

    // Handle server shutdown gracefully
    process.on('SIGTERM', async () => {
      console.log('SIGTERM received, shutting down gracefully');
      server.close();
      await redisClient.quit();
      process.exit(0);
    });

  } catch (error) {
    console.error("❌ Failed to initialize server:", error);
    process.exit(1);
  }
}

main();
