import React, { useState, useRef, useEffect } from "react";
import { useAIService } from "../hooks/useAIService";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { MdClose } from "react-icons/md";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface AIPairCoderProps {
  code: string;
  language: string;
  isOpen: boolean;
  onClose: () => void;
}

const AIPairCoder: React.FC<AIPairCoderProps> = ({
  code,
  language,
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "chat" | "suggest" | "explain" | "bugs" | "review"
  >("chat");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { getSuggestion, explainCode, findBugs, getCodeReview, askQuestion } =
    useAIService();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (type: "user" | "ai", content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleAsk = async () => {
    if (!input.trim()) return;

    addMessage("user", input);
    const question = input;
    setInput("");
    setLoading(true);

    try {
      const answer = await askQuestion(question, code);
      addMessage("ai", answer);
    } catch (error) {
      addMessage("ai", "Error processing your question. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggest = async () => {
    setLoading(true);
    addMessage("user", "Get me a code suggestion");

    try {
      const suggestion = await getSuggestion(code, language);
      addMessage("ai", suggestion);
    } catch (error) {
      addMessage("ai", "Error getting suggestion. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async () => {
    setLoading(true);
    addMessage("user", "Explain this code");

    try {
      const explanation = await explainCode(code, language);
      addMessage("ai", explanation);
    } catch (error) {
      addMessage("ai", "Error explaining code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBugs = async () => {
    setLoading(true);
    addMessage("user", "Find bugs in this code");

    try {
      const bugs = await findBugs(code, language);
      addMessage("ai", bugs);
    } catch (error) {
      addMessage("ai", "Error analyzing code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    setLoading(true);
    addMessage("user", "Review my code");

    try {
      const review = await getCodeReview(code, language);
      addMessage("ai", review);
    } catch (error) {
      addMessage("ai", "Error reviewing code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-end md:items-center md:justify-end">
      <div className="bg-gray-800 text-white w-full md:w-96 h-[70vh] md:h-[80vh] md:rounded-lg rounded-t-lg shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 flex justify-between items-center rounded-t-lg md:rounded-t-lg">
          <h2 className="text-xl font-bold">AI Pair Coder</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 p-1 rounded transition"
          >
            <MdClose size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-700 border-b border-gray-600 overflow-x-auto">
          <button
            onClick={() => {
              setActiveTab("chat");
              clearChat();
            }}
            className={`px-3 py-2 text-sm font-semibold transition ${
              activeTab === "chat"
                ? "bg-gray-600 border-b-2 border-blue-500"
                : "hover:bg-gray-600"
            }`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => {
              setActiveTab("suggest");
              clearChat();
            }}
            className={`px-3 py-2 text-sm font-semibold transition ${
              activeTab === "suggest"
                ? "bg-gray-600 border-b-2 border-blue-500"
                : "hover:bg-gray-600"
            }`}
          >
            💡 Suggest
          </button>
          <button
            onClick={() => {
              setActiveTab("explain");
              clearChat();
            }}
            className={`px-3 py-2 text-sm font-semibold transition ${
              activeTab === "explain"
                ? "bg-gray-600 border-b-2 border-blue-500"
                : "hover:bg-gray-600"
            }`}
          >
            📖 Explain
          </button>
          <button
            onClick={() => {
              setActiveTab("bugs");
              clearChat();
            }}
            className={`px-3 py-2 text-sm font-semibold transition ${
              activeTab === "bugs"
                ? "bg-gray-600 border-b-2 border-blue-500"
                : "hover:bg-gray-600"
            }`}
          >
            🐛 Bugs
          </button>
          <button
            onClick={() => {
              setActiveTab("review");
              clearChat();
            }}
            className={`px-3 py-2 text-sm font-semibold transition ${
              activeTab === "review"
                ? "bg-gray-600 border-b-2 border-blue-500"
                : "hover:bg-gray-600"
            }`}
          >
            ⭐ Review
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-8">
              {activeTab === "chat" && (
                <>
                  <p className="text-lg mb-2">Welcome to AI Pair Coder!</p>
                  <p className="text-sm">
                    Ask questions about your code or use the quick actions below.
                  </p>
                </>
              )}
              {activeTab === "suggest" && (
                <p className="text-sm">Click the button to get code suggestions</p>
              )}
              {activeTab === "explain" && (
                <p className="text-sm">Click the button to explain your code</p>
              )}
              {activeTab === "bugs" && (
                <p className="text-sm">Click the button to find potential bugs</p>
              )}
              {activeTab === "review" && (
                <p className="text-sm">Click the button to get a code review</p>
              )}
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-3 py-2 rounded-lg ${
                  msg.type === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-700 text-gray-100 rounded-bl-none"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap break-words">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-700 px-3 py-2 rounded-lg rounded-bl-none">
                <AiOutlineLoading3Quarters className="animate-spin text-blue-400" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        {activeTab === "chat" ? (
          <div className="border-t border-gray-600 p-3 bg-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAsk()}
                placeholder="Ask AI about your code..."
                className="flex-1 bg-gray-600 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                disabled={loading}
              />
              <button
                onClick={handleAsk}
                disabled={loading || !input.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition text-sm font-semibold"
              >
                {loading ? <AiOutlineLoading3Quarters className="animate-spin" /> : "Send"}
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-gray-600 p-3 bg-gray-700">
            <button
              onClick={
                activeTab === "suggest"
                  ? handleSuggest
                  : activeTab === "explain"
                  ? handleExplain
                  : activeTab === "bugs"
                  ? handleBugs
                  : handleReview
              }
              disabled={loading || !code.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition font-semibold"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <AiOutlineLoading3Quarters className="animate-spin" />
                  Processing...
                </div>
              ) : activeTab === "suggest" ? (
                "Get Suggestions"
              ) : activeTab === "explain" ? (
                "Explain Code"
              ) : activeTab === "bugs" ? (
                "Find Bugs"
              ) : (
                "Review Code"
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPairCoder;
