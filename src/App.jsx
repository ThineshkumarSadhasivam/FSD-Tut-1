import { useState } from 'react'
import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'
import './App.css'

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleFeedbackSubmit = (newFeedback) => {
    setFeedbacks(prevFeedbacks => [newFeedback, ...prevFeedbacks]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Feedback System</h1>
        <p>Share your thoughts and see what others have to say</p>
      </header>
      
      <main className="app-main">
        <div className="container">
          <div className="feedback-section">
            <FeedbackForm onFeedbackSubmit={handleFeedbackSubmit} />
          </div>
          
          <div className="feedback-section feedback-list-container">
            <FeedbackList feedbacks={feedbacks} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
