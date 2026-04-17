import React, { useState } from "react";
import "../styles/ComprehensiveEvaluationPanel.css";

interface ScoreBreakdown {
  category: string;
  userScore: number;
  optimalScore: number;
  difference: number;
  feedback: string;
}

interface ComprehensiveEvaluation {
  userScore: number;
  userEvaluation: {
    score: number;
    reasoning: string;
    codeQuality: number;
    efficiency: number;
    readability: number;
    correctness: number;
  };
  optimalScore: number;
  optimalCode: string;
  scoreDifference: number;
  strengths: string[];
  weaknesses: string[];
  improvementSuggestions: string[];
  comparisonReasoning: string;
  bestPractices: string[];
  scoreBreakdown: ScoreBreakdown[];
}

interface ComprehensiveEvaluationPanelProps {
  evaluation: ComprehensiveEvaluation;
  loading: boolean;
  onClose: () => void;
}

const ComprehensiveEvaluationPanel: React.FC<
  ComprehensiveEvaluationPanelProps
> = ({ evaluation, loading, onClose }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "overview"
  );

  const getScoreColor = (score: number): string => {
    if (score >= 80) return "#10b981"; // green
    if (score >= 60) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const getScoreBg = (score: number): string => {
    if (score >= 80) return "rgba(16, 185, 129, 0.15)";
    if (score >= 60) return "rgba(245, 158, 11, 0.15)";
    return "rgba(239, 68, 68, 0.15)";
  };

  if (loading) {
    return (
      <div className="comprehensive-panel">
        <div className="panel-header">
          <h2>🔍 Comprehensive Evaluation</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Analyzing your code against optimal solution...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="comprehensive-panel">
      <div className="panel-header">
        <h2>🔍 Comprehensive Code Evaluation</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      {/* Score Comparison */}
      <div className="score-comparison-section">
        <h3>📊 Score Comparison</h3>
        <div className="score-boxes">
          <div
            className="score-box your-score"
            style={{ backgroundColor: getScoreBg(evaluation.userScore) }}
          >
            <div className="score-label">Your Score</div>
            <div
              className="score-value"
              style={{ color: getScoreColor(evaluation.userScore) }}
            >
              {evaluation.userScore}
            </div>
            <div className="score-max">/100</div>
          </div>

          <div className="score-arrow">→</div>

          <div
            className="score-box optimal-score"
            style={{ backgroundColor: getScoreBg(evaluation.optimalScore) }}
          >
            <div className="score-label">Optimal Score</div>
            <div
              className="score-value"
              style={{ color: getScoreColor(evaluation.optimalScore) }}
            >
              {evaluation.optimalScore}
            </div>
            <div className="score-max">/100</div>
          </div>

          <div className="difference-box">
            <div className="difference-label">Difference</div>
            <div
              className="difference-value"
              style={{
                color: evaluation.scoreDifference > 0 ? "#ef4444" : "#10b981",
              }}
            >
              {evaluation.scoreDifference > 0
                ? `+${evaluation.scoreDifference}`
                : evaluation.scoreDifference}
            </div>
            <div className="difference-msg">
              {evaluation.scoreDifference > 0
                ? "Room for improvement"
                : "Great job!"}
            </div>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="section-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "breakdown" ? null : "breakdown"
            )
          }
        >
          <h3>
            📈 Score Breakdown by Category
            <span className="expand-icon">
              {expandedSection === "breakdown" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "breakdown" && (
          <div className="section-content">
            <div className="breakdown-table">
              {evaluation.scoreBreakdown.map((item, idx) => (
                <div key={idx} className="breakdown-item">
                  <div className="breakdown-header">
                    <span className="category-name">{item.category}</span>
                    <div className="scores-row">
                      <div className="score-badge your">
                        <span className="badge-label">You: </span>
                        <span
                          className="badge-value"
                          style={{
                            color: getScoreColor(item.userScore),
                          }}
                        >
                          {item.userScore}
                        </span>
                      </div>
                      <div className="score-badge optimal">
                        <span className="badge-label">Optimal: </span>
                        <span
                          className="badge-value"
                          style={{
                            color: getScoreColor(item.optimalScore),
                          }}
                        >
                          {item.optimalScore}
                        </span>
                      </div>
                      <div
                        className="score-badge difference"
                        style={{
                          color: item.difference > 0 ? "#ef4444" : "#10b981",
                        }}
                      >
                        {item.difference > 0 ? "+" : ""}
                        {item.difference}
                      </div>
                    </div>
                  </div>
                  <div className="breakdown-bars">
                    <div className="bar-item">
                      <div className="label">Your Code</div>
                      <div className="bar-container">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${item.userScore}%`,
                            backgroundColor: getScoreColor(item.userScore),
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="bar-item">
                      <div className="label">Optimal</div>
                      <div className="bar-container">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${item.optimalScore}%`,
                            backgroundColor: getScoreColor(item.optimalScore),
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  {item.feedback && (
                    <div className="feedback-text">{item.feedback}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Strengths */}
      <div className="section-card strengths-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "strengths" ? null : "strengths"
            )
          }
        >
          <h3>
            ✅ What You Did Well
            <span className="expand-icon">
              {expandedSection === "strengths" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "strengths" && (
          <div className="section-content">
            <ul className="list-items">
              {evaluation.strengths.map((strength, idx) => (
                <li key={idx} className="list-item strength-item">
                  <span className="icon">✓</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
            {evaluation.strengths.length === 0 && (
              <p className="empty-message">No specific strengths noted.</p>
            )}
          </div>
        )}
      </div>

      {/* Weaknesses */}
      <div className="section-card weaknesses-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "weaknesses" ? null : "weaknesses"
            )
          }
        >
          <h3>
            ⚠️ Areas for Improvement
            <span className="expand-icon">
              {expandedSection === "weaknesses" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "weaknesses" && (
          <div className="section-content">
            <ul className="list-items">
              {evaluation.weaknesses.map((weakness, idx) => (
                <li key={idx} className="list-item weakness-item">
                  <span className="icon">✗</span>
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
            {evaluation.weaknesses.length === 0 && (
              <p className="empty-message">No major weaknesses found.</p>
            )}
          </div>
        )}
      </div>

      {/* Improvement Suggestions */}
      <div className="section-card suggestions-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "suggestions" ? null : "suggestions"
            )
          }
        >
          <h3>
            💡 Actionable Improvement Suggestions
            <span className="expand-icon">
              {expandedSection === "suggestions" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "suggestions" && (
          <div className="section-content">
            <ol className="numbered-list">
              {evaluation.improvementSuggestions.map((suggestion, idx) => (
                <li key={idx} className="suggestion-item">
                  {suggestion}
                </li>
              ))}
            </ol>
            {evaluation.improvementSuggestions.length === 0 && (
              <p className="empty-message">No specific suggestions at this time.</p>
            )}
          </div>
        )}
      </div>

      {/* Best Practices */}
      <div className="section-card best-practices-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "practices" ? null : "practices"
            )
          }
        >
          <h3>
            🎯 Best Practices from Optimal Solution
            <span className="expand-icon">
              {expandedSection === "practices" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "practices" && (
          <div className="section-content">
            <ul className="list-items">
              {evaluation.bestPractices.map((practice, idx) => (
                <li key={idx} className="list-item practice-item">
                  <span className="icon">⭐</span>
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
            {evaluation.bestPractices.length === 0 && (
              <p className="empty-message">No additional practices noted.</p>
            )}
          </div>
        )}
      </div>

      {/* Detailed Comparison Reasoning */}
      <div className="section-card reasoning-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "reasoning" ? null : "reasoning"
            )
          }
        >
          <h3>
            📝 Detailed Comparison Analysis
            <span className="expand-icon">
              {expandedSection === "reasoning" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "reasoning" && (
          <div className="section-content">
            <div className="reasoning-text">{evaluation.comparisonReasoning}</div>
          </div>
        )}
      </div>

      {/* Optimal Code Reference */}
      <div className="section-card code-reference-card">
        <div
          className="section-header"
          onClick={() =>
            setExpandedSection(
              expandedSection === "optimalCode" ? null : "optimalCode"
            )
          }
        >
          <h3>
            💻 Optimal Solution Reference
            <span className="expand-icon">
              {expandedSection === "optimalCode" ? "▼" : "▶"}
            </span>
          </h3>
        </div>
        {expandedSection === "optimalCode" && (
          <div className="section-content">
            <div className="code-block">
              <pre>
                <code>{evaluation.optimalCode}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComprehensiveEvaluationPanel;
