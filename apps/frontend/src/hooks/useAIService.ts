import { useCallback } from "react";
import { IP_ADDRESS } from "../Globle";

interface AIResponse {
  suggestion?: string;
  explanation?: string;
  bugs?: string;
  review?: string;
  completion?: string;
  answer?: string;
  error?: string;
}

export const useAIService = () => {
  const baseURL = `http://${IP_ADDRESS}:3000`;

  const getSuggestion = useCallback(
    async (code: string, language: string): Promise<string> => {
      try {
        console.log(`Fetching suggestion from ${baseURL}/ai/suggestion`);
        const response = await fetch(`${baseURL}/ai/suggestion`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.suggestion || "No suggestion available";
      } catch (error) {
        console.error("❌ Error getting suggestion:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  const explainCode = useCallback(
    async (code: string, language: string): Promise<string> => {
      try {
        console.log(`Fetching explanation from ${baseURL}/ai/explain`);
        const response = await fetch(`${baseURL}/ai/explain`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.explanation || "Unable to explain";
      } catch (error) {
        console.error("❌ Error explaining code:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  const findBugs = useCallback(
    async (code: string, language: string): Promise<string> => {
      try {
        console.log(`Fetching bugs from ${baseURL}/ai/bugs`);
        const response = await fetch(`${baseURL}/ai/bugs`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.bugs || "No bugs found";
      } catch (error) {
        console.error("❌ Error finding bugs:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  const getCodeReview = useCallback(
    async (code: string, language: string): Promise<string> => {
      try {
        console.log(`Fetching review from ${baseURL}/ai/review`);
        const response = await fetch(`${baseURL}/ai/review`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.review || "No review available";
      } catch (error) {
        console.error("❌ Error getting review:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  const completeCode = useCallback(
    async (code: string, language: string): Promise<string> => {
      try {
        console.log(`Fetching completion from ${baseURL}/ai/complete`);
        const response = await fetch(`${baseURL}/ai/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.completion || "Unable to complete";
      } catch (error) {
        console.error("❌ Error completing code:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  const askQuestion = useCallback(
    async (question: string, code?: string): Promise<string> => {
      try {
        console.log(`Fetching answer from ${baseURL}/ai/ask`);
        const response = await fetch(`${baseURL}/ai/ask`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, code }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `HTTP ${response.status}`);
        }
        
        const data: AIResponse = await response.json();
        return data.answer || "Unable to answer";
      } catch (error) {
        console.error("❌ Error asking question:", error);
        return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      }
    },
    []
  );

  return {
    getSuggestion,
    explainCode,
    findBugs,
    getCodeReview,
    completeCode,
    askQuestion,
  };
};
