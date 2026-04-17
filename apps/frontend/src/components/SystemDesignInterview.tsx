import React, { useState, useRef, useEffect } from "react";
import { MdClose } from "react-icons/md";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface Message {
  id: string;
  type: "user" | "ai" | "system";
  content: string;
  timestamp: Date;
}

interface SystemDesignInterviewProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InterviewScore {
  requirementsGathering: number;
  architecture: number;
  scalability: number;
  tradeOffs: number;
  communication: number;
  overallScore: number;
  feedback: string[];
}

const SYSTEM_DESIGN_TOPICS = [
  "Design a URL Shortener",
  "Design a Social Media Feed",
    "Design a Real-time Chat System",
  "Design a Notification System",
  "Design a Rate Limiter",
  "Design a Cache System",
  "Design a Video Streaming Service",
  "Design an E-commerce Platform",
  "Design a Search Engine",
  "Design a Distributed Database",
];

const SYSTEM_DESIGN_QUESTIONS = {
  "Design a URL Shortener": [
    "What are the functional requirements?",
    "How would you handle scaling?",
    "What database would you choose?",
    "How would you handle load balancing?",
    "What about URL expiration?",
  ],
  "Design a Social Media Feed": [
    "How would you design the feed algorithm?",
    "How would you handle real-time updates?",
    "What about data consistency?",
    "How would you optimize query performance?",
    "How would you handle spam and abuse?",
  ],
  "Design a Real-time Chat System": [
    "How would you handle message delivery?",
    "What about message ordering?",
    "How would you handle offline users?",
    "What about end-to-end encryption?",
    "How would you optimize for mobile?",
  ],
  "Design a Notification System": [
    "How would you ensure notification delivery?",
    "What about notification ordering?",
    "How would you handle rate limiting?",
    "What about different notification types?",
    "How would you scale to millions of users?",
  ],
  "Design a Rate Limiter": [
    "What algorithm would you use?",
    "How would you track user requests?",
    "What about distributed rate limiting?",
    "How would you handle burst traffic?",
    "What about different tier limits?",
  ],
};

const SystemDesignInterview: React.FC<SystemDesignInterviewProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [interviewScore, setInterviewScore] = useState<InterviewScore | null>(null);
  const [responseCount, setResponseCount] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setSuggestedQuestions(
      SYSTEM_DESIGN_QUESTIONS[topic as keyof typeof SYSTEM_DESIGN_QUESTIONS] ||
        []
    );
    setMessages([]);

    // Add welcome message for the topic
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      type: "system",
      content: `Welcome to System Design Interview: ${topic}\n\nI'll be your interviewer to evaluate your system design skills. Let's discuss:\n\n✓ Requirements gathering\n✓ High-level architecture\n✓ Database design\n✓ Scalability and performance\n✓ Trade-offs and decisions\n\nLet's start! What are your initial thoughts on this system?`,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  const calculateScore = (): InterviewScore => {
    const totalResponses = responseCount;
    
    // Scoring criteria based on responses
    let requirementsScore = Math.min(25, Math.floor((totalResponses / 2) * 10));
    let architectureScore = Math.min(25, Math.floor((totalResponses / 2) * 10));
    let scalabilityScore = Math.min(20, Math.floor((totalResponses / 3) * 8));
    let tradeOffsScore = Math.min(15, Math.floor((totalResponses / 3) * 6));
    let communicationScore = Math.min(15, Math.floor((totalResponses / 1.5) * 5));

    const overallScore = requirementsScore + architectureScore + scalabilityScore + tradeOffsScore + communicationScore;

    const feedback: string[] = [];

    if (requirementsScore < 20) feedback.push("⚠️ Focus more on clarifying requirements upfront");
    if (architectureScore < 20) feedback.push("⚠️ Provide more details about system components and architecture");
    if (scalabilityScore < 15) feedback.push("⚠️ Consider discussing scalability strategies");
    if (tradeOffsScore < 12) feedback.push("⚠️ Explain trade-offs between different design choices");
    if (communicationScore < 12) feedback.push("⚠️ Be more thorough in explaining your reasoning");

    if (requirementsScore >= 20) feedback.push("✅ Good requirements gathering");
    if (architectureScore >= 20) feedback.push("✅ Strong architectural thinking");
    if (scalabilityScore >= 15) feedback.push("✅ Solid scalability insights");
    if (tradeOffsScore >= 12) feedback.push("✅ Good trade-off analysis");

    return {
      requirementsGathering: requirementsScore,
      architecture: architectureScore,
      scalability: scalabilityScore,
      tradeOffs: tradeOffsScore,
      communication: communicationScore,
      overallScore: Math.round(overallScore),
      feedback,
    };
  };

  const handleEndInterview = () => {
    const score = calculateScore();
    setInterviewScore(score);
    setShowResults(true);
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");
    setLoading(true);
    setResponseCount((prev) => prev + 1);

    // Simulate AI interviewer response with scoring feedback
    setTimeout(() => {
      const responses = [
        `That's a good point about ${userInput.substring(0, 20)}. Can you elaborate more on how you would handle scaling that?`,
        `Interesting approach! Have you considered the trade-offs between consistency and availability here?`,
        `I see. Let's dig deeper - what about failure scenarios? How would your system handle that?`,
        `Good thinking! Now, what about the backend infrastructure? How would you organize your services?`,
        `That's a viable solution. What would be your database schema for this? Can you draw it out?`,
        `Great! You're considering the right aspects. How would you monitor and optimize performance?`,
        `Excellent point about scalability. What about data replication and consistency models?`,
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: randomResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setLoading(false);
    }, 1500);
  };

  const clearChat = () => {
    setMessages([]);
    setSelectedTopic("");
    setSuggestedQuestions([]);
    setShowResults(false);
    setResponseCount(0);
    setInterviewScore(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
      <div className="bg-gray-800 text-white w-full max-w-4xl h-[90vh] rounded-lg shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4 flex justify-between items-center rounded-t-lg">
          <h2 className="text-2xl font-bold">🏗️ System Design Interview</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-purple-800 p-1 rounded transition"
          >
            <MdClose size={28} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex">
          {/* Left Panel - Topic Selection & Questions */}
          {!selectedTopic ? (
            <div className="w-full md:w-1/3 p-4 border-r border-gray-700 overflow-y-auto">
              <h3 className="text-lg font-semibold mb-4 text-purple-400">
                Select a Topic
              </h3>
              <div className="space-y-2">
                {SYSTEM_DESIGN_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => handleTopicSelect(topic)}
                    className="w-full text-left px-4 py-3 rounded bg-gray-700 hover:bg-gray-600 transition text-sm font-medium border border-gray-600 hover:border-purple-500"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="w-full md:w-1/3 p-4 border-r border-gray-700 overflow-y-auto">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-purple-400">
                  {selectedTopic}
                </h3>
                <button
                  onClick={clearChat}
                  className="text-xs text-purple-400 hover:text-purple-300 mb-4"
                >
                  ← Back to topics
                </button>
              </div>
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-3 font-semibold">
                  SUGGESTED QUESTIONS:
                </p>
                <div className="space-y-2">
                  {suggestedQuestions.map((question, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestedQuestion(question)}
                      className="w-full text-left px-3 py-2 rounded bg-purple-700 hover:bg-purple-600 transition text-xs text-gray-100 border border-purple-600 hover:border-purple-500"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tips Section */}
              <div className="mt-6 pt-4 border-t border-gray-700">
                <p className="text-xs text-gray-400 mb-2 font-semibold">
                  💡 INTERVIEW TIPS:
                </p>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li>• Ask clarifying questions first</li>
                  <li>• Discuss trade-offs explicitly</li>
                  <li>• Think about scalability</li>
                  <li>• Consider failure scenarios</li>
                  <li>• Question your assumptions</li>
                </ul>
              </div>
            </div>
          )}

          {/* Right Panel - Chat */}
          <div className="w-full md:w-2/3 flex flex-col">
            {!selectedTopic ? (
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                  <p className="text-2xl mb-4">🎯</p>
                  <p className="text-gray-300">
                    Select a system design topic from the left to begin your interview.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.type === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-md px-4 py-3 rounded-lg ${
                          msg.type === "user"
                            ? "bg-purple-600 text-white rounded-br-none"
                            : msg.type === "system"
                            ? "bg-gray-700 text-gray-100 rounded-bl-none border border-purple-500"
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
                      <div className="bg-gray-700 px-4 py-3 rounded-lg rounded-bl-none">
                        <AiOutlineLoading3Quarters className="animate-spin text-purple-400" />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Results Panel */}
                {showResults && interviewScore && (
                  <div className="border-t border-gray-700 p-4 bg-gray-700 max-h-96 overflow-y-auto">
                    <div className="space-y-4">
                      <div className="text-center">
                        <h3 className="text-xl font-bold text-purple-400 mb-2">
                          Interview Results
                        </h3>
                        <div className="bg-gray-800 rounded-lg p-4 mb-4">
                          <p className="text-4xl font-bold text-purple-300 mb-2">
                            {interviewScore.overallScore}/100
                          </p>
                          <p className="text-sm text-gray-300">Overall Performance</p>
                        </div>
                      </div>

                      {/* Score Breakdown */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-400">Requirements</p>
                          <p className="text-lg font-bold text-blue-400">
                            {interviewScore.requirementsGathering}/25
                          </p>
                        </div>
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-400">Architecture</p>
                          <p className="text-lg font-bold text-green-400">
                            {interviewScore.architecture}/25
                          </p>
                        </div>
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-400">Scalability</p>
                          <p className="text-lg font-bold text-yellow-400">
                            {interviewScore.scalability}/20
                          </p>
                        </div>
                        <div className="bg-gray-800 rounded p-3">
                          <p className="text-xs text-gray-400">Trade-offs</p>
                          <p className="text-lg font-bold text-orange-400">
                            {interviewScore.tradeOffs}/15
                          </p>
                        </div>
                      </div>

                      {/* Feedback */}
                      <div className="bg-gray-800 rounded p-3">
                        <p className="text-sm font-bold text-gray-300 mb-2">Feedback:</p>
                        <ul className="text-xs text-gray-300 space-y-1">
                          {interviewScore.feedback.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Input Area / End Interview Button */}
                <div className="border-t border-gray-700 p-4 bg-gray-700">
                  {!showResults ? (
                    <>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                          placeholder="Share your approach..."
                          className="flex-1 bg-gray-600 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                          disabled={loading}
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={loading || !input.trim()}
                          className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition text-sm font-semibold"
                        >
                          {loading ? (
                            <AiOutlineLoading3Quarters className="animate-spin" />
                          ) : (
                            "Send"
                          )}
                        </button>
                      </div>
                      <button
                        onClick={handleEndInterview}
                        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded transition text-sm font-semibold"
                      >
                        📊 End Interview & See Grading
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setShowResults(false);
                        clearChat();
                      }}
                      className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded transition text-sm font-semibold"
                    >
                      🔄 Start New Interview
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemDesignInterview;
