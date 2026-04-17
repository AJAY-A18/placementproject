import React, { useState } from "react";
import "../styles/EvaluationPanel.css";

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

interface EvaluationPanelProps {
  roomId: string;
  evaluationResult?: ComparisonResult;
  loading: boolean;
  onClose: () => void;
}

const EvaluationPanel: React.FC<EvaluationPanelProps> = ({
  roomId,
  evaluationResult,
  loading,
  onClose,
}) => {
  const [expandedSolution, setExpandedSolution] = useState<string | null>(null);

  const getScoreColor = (score: number): string => {
    if (score >= 80) return "#10b981"; // green
    if (score >= 60) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const getScoreBg = (score: number): string => {
    if (score >= 80) return "rgba(16, 185, 129, 0.1)";
    if (score >= 60) return "rgba(245, 158, 11, 0.1)";
    return "rgba(239, 68, 68, 0.1)";
  };

  if (loading) {
    return (
      <div className="evaluation-panel">
        <div className="evaluation-header">
          <h2>Analyzing Solutions...</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Comparing solutions with RAG Evaluator...</p>
        </div>
      </div>
    );
  }

  if (!evaluationResult) {
    return (
      <div className="evaluation-panel">
        <div className="evaluation-header">
          <h2>Solution Evaluator</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="empty-state">
          <p>No evaluations yet. Compare solutions to see analysis.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="evaluation-panel">
      <div className="evaluation-header">
        <h2>Solution Comparison & Evaluation</h2>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      {/* Overall Insights */}
      <div className="insights-section">
        <h3>📊 Overall Analysis</h3>
        <p className="insights-text">{evaluationResult.overallInsights}</p>
      </div>

      {/* Best Solution Highlight */}
      <div className="best-solution-badge">
        <span className="badge-label">🏆 Best Solution</span>
        <span className="badge-id">
          {evaluationResult.bestSolution.slice(0, 20)}...
        </span>
      </div>

      {/* Recommendations */}
      <div className="recommendations-section">
        <h3>💡 Recommendations</h3>
        <p>{evaluationResult.recommendations}</p>
      </div>

      {/* Detailed Scores */}
      <div className="scores-container">
        <h3>📈 Detailed Evaluation Scores</h3>

        {evaluationResult.solutions.map((solution, index) => (
          <div
            key={solution.submissionId}
            className="solution-card"
            style={{
              borderLeft: `4px solid ${getScoreColor(solution.score)}`,
              backgroundColor: getScoreBg(solution.score),
            }}
          >
            <div
              className="solution-header"
              onClick={() =>
                setExpandedSolution(
                  expandedSolution === solution.submissionId
                    ? null
                    : solution.submissionId
                )
              }
            >
              <div className="solution-title">
                <span className="solution-number">Solution {index + 1}</span>
                <span className="solution-id">
                  {solution.submissionId.slice(0, 16)}...
                </span>
                {solution.submissionId === evaluationResult.bestSolution && (
                  <span className="best-badge">⭐ Best</span>
                )}
              </div>
              <div className="score-display">
                <div
                  className="overall-score"
                  style={{
                    color: getScoreColor(solution.score),
                  }}
                >
                  {solution.score}
                  <span className="score-label">/100</span>
                </div>
                <span className="expand-icon">
                  {expandedSolution === solution.submissionId ? "▼" : "▶"}
                </span>
              </div>
            </div>

            {expandedSolution === solution.submissionId && (
              <div className="solution-details">
                <div className="metric-row">
                  <div className="metric">
                    <span className="metric-label">Code Quality</span>
                    <div className="metric-bar">
                      <div
                        className="metric-fill"
                        style={{
                          width: `${solution.codeQuality}%`,
                          backgroundColor: getScoreColor(solution.codeQuality),
                        }}
                      ></div>
                    </div>
                    <span className="metric-value">{solution.codeQuality}%</span>
                  </div>

                  <div className="metric">
                    <span className="metric-label">Efficiency</span>
                    <div className="metric-bar">
                      <div
                        className="metric-fill"
                        style={{
                          width: `${solution.efficiency}%`,
                          backgroundColor: getScoreColor(solution.efficiency),
                        }}
                      ></div>
                    </div>
                    <span className="metric-value">{solution.efficiency}%</span>
                  </div>
                </div>

                <div className="metric-row">
                  <div className="metric">
                    <span className="metric-label">Readability</span>
                    <div className="metric-bar">
                      <div
                        className="metric-fill"
                        style={{
                          width: `${solution.readability}%`,
                          backgroundColor: getScoreColor(solution.readability),
                        }}
                      ></div>
                    </div>
                    <span className="metric-value">{solution.readability}%</span>
                  </div>

                  <div className="metric">
                    <span className="metric-label">Correctness</span>
                    <div className="metric-bar">
                      <div
                        className="metric-fill"
                        style={{
                          width: `${solution.correctness}%`,
                          backgroundColor: getScoreColor(solution.correctness),
                        }}
                      ></div>
                    </div>
                    <span className="metric-value">{solution.correctness}%</span>
                  </div>
                </div>

                <div className="reasoning">
                  <h4>Analysis</h4>
                  <p>{solution.reasoning}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="comparison-matrix">
        <h3>🔍 Score Comparison Matrix</h3>
        <div className="matrix-table">
          <div className="matrix-row header-row">
            <div className="matrix-cell header-cell">Solution</div>
            <div className="matrix-cell header-cell">Overall</div>
            <div className="matrix-cell header-cell">Quality</div>
            <div className="matrix-cell header-cell">Efficiency</div>
            <div className="matrix-cell header-cell">Readability</div>
            <div className="matrix-cell header-cell">Correctness</div>
          </div>

          {evaluationResult.solutions.map((solution, index) => (
            <div key={solution.submissionId} className="matrix-row">
              <div className="matrix-cell">Sol {index + 1}</div>
              <div className="matrix-cell">
                <strong>{solution.score}</strong>
              </div>
              <div className="matrix-cell">{solution.codeQuality}</div>
              <div className="matrix-cell">{solution.efficiency}</div>
              <div className="matrix-cell">{solution.readability}</div>
              <div className="matrix-cell">{solution.correctness}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EvaluationPanel;
