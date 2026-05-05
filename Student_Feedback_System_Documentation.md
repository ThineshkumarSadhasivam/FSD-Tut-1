# Student Feedback System - Complete Project Documentation

## Project Scenario

The Student Feedback System is a React web application designed to enable students to submit their feedback and view all submitted responses in real-time. This project demonstrates fundamental React concepts including state management, controlled components, form validation, and component composition.

### Key Features
- **FeedbackForm Component**: Controlled form with validation for Student Name, Email ID, Contact Number, and Feedback Message
- **FeedbackList Component**: Displays submitted feedback with student information, timestamp, and feedback message
- **State Management**: Centralized state in App component using React hooks
- **Form Validation**: Email format and contact number validation with user-friendly error messages
- **Dynamic Updates**: Real-time feedback list updates when new feedback is submitted
- **Modern UI**: Clean, responsive design with hover effects and smooth animations

## VS Code Project Structure

```
fsd_tut_1/
├── .git/                           # Git version control
├── .gitignore                      # Git ignore file
├── README.md                       # Project documentation
├── eslint.config.js               # ESLint configuration
├── index.html                      # HTML entry point
├── package-lock.json              # Dependency lock file
├── package.json                   # Project dependencies and scripts
├── public/                        # Static assets
│   ├── favicon.svg               # Favicon
│   └── icons.svg                 # Icons
├── src/                          # Source code
│   ├── assets/                   # Project assets
│   │   ├── hero.png             # Hero image
│   │   ├── react.svg            # React logo
│   │   └── vite.svg             # Vite logo
│   ├── components/               # React components
│   │   ├── FeedbackForm.jsx     # Form component
│   │   └── FeedbackList.jsx     # List component
│   ├── App.css                   # App-specific styles
│   ├── App.jsx                   # Main app component
│   ├── index.css                 # Global styles
│   └── main.jsx                  # React entry point
└── vite.config.js                # Vite configuration
```

## Technology Stack

- **React 19**: Modern React with functional components and hooks
- **Vite 8**: Fast development tool and build system
- **JavaScript ES6+**: Modern JavaScript features
- **CSS3**: Modern styling with responsive design
- **ESLint**: Code quality and linting

## Component Code

### 1. Main App Component (`src/App.jsx`)

```jsx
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
```

### 2. FeedbackForm Component (`src/components/FeedbackForm.jsx`)

```jsx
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
```

### 3. FeedbackList Component (`src/components/FeedbackList.jsx`)

```jsx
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
```

## Configuration Files

### 4. React Entry Point (`src/main.jsx`)

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### 5. HTML Template (`index.html`)

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>fsd_tut_1</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### 6. Package Configuration (`package.json`)

```json
{
  "name": "fsd_tut_1",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.5",
    "react-dom": "^19.2.5"
  },
  "devDependencies": {
    "@babel/core": "^7.29.0",
    "@eslint/js": "^10.0.1",
    "@rolldown/plugin-babel": "^0.2.3",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "babel-plugin-react-compiler": "^1.0.0",
    "eslint": "^10.2.1",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.5.0",
    "vite": "^8.0.10"
  }
}
```

### 7. Vite Configuration (`vite.config.js`)

```javascript
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
```

## Styling

### 8. Application Styles (`src/App.css`)

```css
/* Basic Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0; /* IMPORTANT */
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

.app {
  min-height: 100vh;
  background-color: #f5f5f5;
  color: #333;
  width: 100%;
  margin: 0;
}

.app-header {
  background-color: #fff;
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

.app-header h1 {
  color: #333;
  font-size: 28px;
  margin-bottom: 8px;
}

.app-header p {
  color: #666;
  font-size: 16px;
}

.app-main {
  padding: 20px;
  width: 100%;
}

.container {
  display: grid;
  grid-template-columns: minmax(320px, 30%) 1fr;
  gap: 20px;
  width: 100%;
}

/* Simple Sections */
.feedback-section {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #ddd;
}

.feedback-list-container {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #ddd;
  max-height: 600px;
  overflow-y: auto;
}

/* Simple Form */
.feedback-form h2 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
  font-size: 14px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  background-color: #fff;
  color: #000;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #999;
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #0056b3;
}

/* Simple Feedback List */
.feedback-list h2 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.feedback-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.feedback-item {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 15px;
}

.feedback-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.student-name {
  font-weight: bold;
  color: #333;
  font-size: 16px;
}

.timestamp {
  font-size: 12px;
  color: #666;
  background-color: #f0f0f0;
  padding: 4px 8px;
  border-radius: 12px;
}

.feedback-details {
  margin-bottom: 10px;
  font-size: 14px;
  color: #555;
}

.detail-item {
  margin-bottom: 5px;
}

.feedback-message {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  border-left: 3px solid #007bff;
}

.feedback-message p {
  margin: 0;
  color: #333;
  line-height: 1.4;
}

/* Simple Empty State */
.no-feedback {
  text-align: center;
  padding: 40px 20px;
  color: #666;
  border: 1px dashed #ccc;
  border-radius: 4px;
  background-color: #f9f9f9;
}
```

### 9. Global Styles (`src/index.css`)

```css
:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --code-bg: #f4f3ec;
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  --social-bg: rgba(244, 243, 236, 0.5);
  --shadow:
    rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;

  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

body {
  margin: 0;
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
```

## Key React Concepts Demonstrated

### State Management
- **useState Hook**: Used in App component to manage the feedback array
- **Controlled Components**: Form inputs are controlled by React state
- **Props Drilling**: Data flows from parent to child components

### Form Handling
- **Controlled Form**: All form inputs are controlled by React state
- **Event Handling**: onChange and onSubmit event handlers
- **Form Validation**: Client-side validation with regex patterns
- **Form Reset**: Automatic form clearing after submission

### Component Architecture
- **Component Composition**: Building UI from reusable components
- **Props Interface**: Clear props contracts between components
- **Conditional Rendering**: Showing empty state when no feedback exists
- **List Rendering**: Mapping over arrays to render dynamic content

### Data Flow
1. User fills form → Form state updates
2. User submits → Form validates data
3. Valid data → Creates feedback object with timestamp
4. Feedback sent to App component via callback
5. App updates state → FeedbackList re-renders with new data

## Development Workflow

### Getting Started
1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Open browser: `http://localhost:5173`

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## Project Summary

This Student Feedback System demonstrates:
- Modern React development with functional components and hooks
- Form validation and controlled component patterns
- State management and data flow in React applications
- Responsive CSS design with modern styling techniques
- Component-based architecture and separation of concerns
- Real-time UI updates based on state changes

The application provides a complete, working example of a React application that can be used as a learning reference or starting point for more complex projects.
