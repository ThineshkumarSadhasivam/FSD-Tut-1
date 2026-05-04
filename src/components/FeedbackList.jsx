
function FeedbackList({ feedbacks }) {
  if (!feedbacks || feedbacks.length === 0) {
    return (
      <div className="feedback-list">
        <h2>Submitted Feedback</h2>
        <p className="no-feedback">No feedback submitted yet. Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="feedback-list">
      <h2>Submitted Feedback ({feedbacks.length})</h2>
      <div className="feedback-items">
        {feedbacks.map((feedback) => (
          <div key={feedback.id} className="feedback-item">
            <div className="feedback-header">
              <h3 className="student-name">{feedback.studentName}</h3>
              <span className="timestamp">{feedback.timestamp}</span>
            </div>
            
            <div className="feedback-details">
              <div className="detail-item email">
                <strong>Email:</strong> {feedback.email}
              </div>
              <div className="detail-item contact">
                <strong>Contact:</strong> {feedback.contactNo}
              </div>
            </div>
            
            <div className="feedback-message">
              <strong>Feedback:</strong>
              <p>{feedback.feedbackMessage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeedbackList;
