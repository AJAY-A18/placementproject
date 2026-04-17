import React, { useState, useEffect } from "react";
import "../styles/SubmissionHistory.css";
import { IP_ADDRESS } from "../Globle";

interface Submission {
  submissionId: string;
  code: string;
  language: string;
  input: string;
  output: string;
  userId: string;
  timestamp: number;
}

interface SubmissionHistoryProps {
  roomId: string;
  onCompare: (submissionIds: string[]) => void;
  onClose: () => void;
  loading: boolean;
}

const SubmissionHistory: React.FC<SubmissionHistoryProps> = ({
  roomId,
  onCompare,
  onClose,
  loading,
}) => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, [roomId]);

  const fetchSubmissions = async () => {
    try {
      setFetching(true);
      const response = await fetch(
        `http://${IP_ADDRESS}:3000/api/submissions/${roomId}`
      );
      const data = await response.json();
      setSubmissions(data.submissions || []);
    } catch (error) {
      console.error("Error fetching submissions:", error);
    } finally {
      setFetching(false);
    }
  };

  const toggleSubmission = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleCompare = () => {
    if (selectedIds.size < 2) {
      alert("Please select at least 2 submissions to compare");
      return;
    }
    onCompare(Array.from(selectedIds));
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="submission-history-modal">
      <div className="submission-history">
        <div className="history-header">
          <h2>Select Submissions to Compare</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {fetching ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="empty-state">
            <p>No submissions yet. Submit your code first!</p>
          </div>
        ) : (
          <>
            <div className="submissions-list">
              {submissions.map((submission) => (
                <div
                  key={submission.submissionId}
                  className={`submission-item ${
                    selectedIds.has(submission.submissionId) ? "selected" : ""
                  }`}
                  onClick={() => toggleSubmission(submission.submissionId)}
                >
                  <div className="checkbox">
                    {selectedIds.has(submission.submissionId) && (
                      <span className="checkmark">✓</span>
                    )}
                  </div>

                  <div className="submission-info">
                    <div className="submission-header">
                      <span className="language-badge">{submission.language}</span>
                      <span className="time">{formatTime(submission.timestamp)}</span>
                    </div>
                    <div className="submission-preview">
                      {submission.code.slice(0, 100)}
                      {submission.code.length > 100 ? "..." : ""}
                    </div>
                    <div className="output-preview">
                      Output: {submission.output.slice(0, 60)}
                      {submission.output.length > 60 ? "..." : ""}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="history-footer">
              <div className="selection-info">
                Selected: {selectedIds.size} / {submissions.length}
              </div>
              <button
                className="compare-btn"
                onClick={handleCompare}
                disabled={selectedIds.size < 2 || loading}
              >
                {loading ? "Analyzing..." : `Compare (${selectedIds.size})`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SubmissionHistory;
