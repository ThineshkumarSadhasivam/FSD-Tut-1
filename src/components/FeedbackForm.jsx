import { useState } from 'react';

function FeedbackForm({ onFeedbackSubmit }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    contactNo: '',
    feedbackMessage: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields are filled
    if (!formData.studentName || !formData.email || !formData.contactNo || !formData.feedbackMessage) {
      alert('Please fill in all fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Validate contact number (basic validation)
    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(formData.contactNo.replace(/\s/g, ''))) {
      alert('Please enter a valid 10-digit contact number');
      return;
    }

    // Create feedback object with timestamp
    const feedback = {
      ...formData,
      id: Date.now(),
      timestamp: new Date().toLocaleString()
    };

    // Send feedback to parent component
    onFeedbackSubmit(feedback);

    // Clear form fields
    setFormData({
      studentName: '',
      email: '',
      contactNo: '',
      feedbackMessage: ''
    });
  };

  return (
    <div className="feedback-form">
      <h2>Submit Your Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name:</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email ID:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactNo">Contact No.:</label>
          <input
            type="tel"
            id="contactNo"
            name="contactNo"
            value={formData.contactNo}
            onChange={handleChange}
            placeholder="Enter your 10-digit contact number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="feedbackMessage">Feedback Message:</label>
          <textarea
            id="feedbackMessage"
            name="feedbackMessage"
            value={formData.feedbackMessage}
            onChange={handleChange}
            placeholder="Enter your feedback message"
            rows="4"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;
