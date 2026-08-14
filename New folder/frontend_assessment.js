import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { startAssessment, getNextQuestions, submitAssessment, selectMajor } from '../api/api';
import './Assessment.css';

function Assessment({ user }) {
  const navigate = useNavigate();
  const [step, setStep] = useState('intro'); // intro, questions, results
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [assessmentId, setAssessmentId] = useState(null);

  const startTest = async () => {
    setLoading(true);
    try {
      const data = await startAssessment();
      setQuestions(data.questions);
      setStep('questions');
    } catch (error) {
      alert('Failed to start assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (option) => {
    const newAnswer = {
      question_id: questions[currentQuestionIndex].id,
      question: questions[currentQuestionIndex].question,
      answer: option,
      category: questions[currentQuestionIndex].category
    };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    // Check if we need more questions
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (newAnswers.length < 30) {
      // Try to get more questions
      setLoading(true);
      try {
        const data = await getNextQuestions(newAnswers, newAnswers.length);
        if (data.questions && data.questions.length > 0) {
          setQuestions([...questions, ...data.questions]);
          setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
          // No more questions, submit
          await submitTest(newAnswers);
        }
      } catch (error) {
        await submitTest(newAnswers);
      } finally {
        setLoading(false);
      }
    } else {
      // Reached max questions, submit
      await submitTest(newAnswers);
    }
  };

  const submitTest = async (finalAnswers) => {
    setLoading(true);
    try {
      const data = await submitAssessment(finalAnswers);
      setResults(data.results);
      setAssessmentId(data.assessment_id);
      setStep('results');
    } catch (error) {
      alert('Failed to analyze assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMajor = async (major) => {
    try {
      await selectMajor(major, assessmentId);
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to save selection. Please try again.');
    }
  };

  if (step === 'intro') {
    return (
      <div className="assessment-page">
        <div className="container">
          <div className="assessment-intro">
            <h1>Major Assessment</h1>
            <p className="intro-description">
              Take this adaptive assessment to discover which major suits you best. 
              We'll start with a few basic questions and adapt based on your answers.
            </p>
            
            <div className="intro-features">
              <div className="intro-feature">
                <div className="feature-num">5-30</div>
                <div className="feature-text">Questions</div>
              </div>
              <div className="intro-feature">
                <div className="feature-num">10-15</div>
                <div className="feature-text">Minutes</div>
              </div>
              <div className="intro-feature">
                <div className="feature-num">3</div>
                <div className="feature-text">Majors Analyzed</div>
              </div>
            </div>

            <div className="intro-topics">
              <h3>What we'll assess:</h3>
              <ul>
                <li>Technical interests and skills</li>
                <li>Communication and teamwork preferences</li>
                <li>Career goals and aspirations</li>
                <li>Problem-solving approaches</li>
              </ul>
            </div>

            <button 
              className="btn-primary btn-large" 
              onClick={startTest}
              disabled={loading}
            >
              {loading ? <span className="loading-spinner"></span> : 'Begin Assessment'}
            </button>
            
            <button 
              className="btn-secondary" 
              onClick={() => navigate('/dashboard')}
              style={{ marginTop: '16px' }}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'questions') {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / Math.min(questions.length, 30)) * 100;

    return (
      <div className="assessment-page">
        <div className="container">
          <div className="assessment-progress">
            <div className="progress-info">
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          {loading ? (
            <div className="question-loading">
              <div className="loading-spinner" style={{ width: '40px', height: '40px' }}></div>
              <p>Loading next question...</p>
            </div>
          ) : (
            <div className="question-card">
              <div className="question-category">{currentQuestion.category}</div>
              <h2 className="question-text">{currentQuestion.question}</h2>
              
              <div className="options-grid">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    className="option-button"
                    onClick={() => handleAnswer(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (step === 'results' && results) {
    return (
      <div className="assessment-page">
        <div className="container">
          <div className="results-section">
            <h1 className="results-title">Your Results</h1>
            
            <div className="recommended-major">
              <div className="major-label">Recommended Major</div>
              <div className="major-name">{results.recommended_major}</div>
            </div>

            <div className="percentages-section">
              <h3>Major Match Percentages</h3>
              {Object.entries(results.percentages).map(([major, percent]) => (
                <div key={major} className="percentage-item">
                  <div className="percentage-header">
                    <span className="major-label-small">{major}</span>
                    <span className="percentage-value">{Math.round(percent)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="narrative-section">
              <h3>Why This Major?</h3>
              <p className="narrative-text">{results.narrative}</p>
            </div>

            <div className="results-actions">
              <button 
                className="btn-primary btn-large"
                onClick={() => handleSelectMajor(results.recommended_major)}
              >
                Confirm Selection
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate('/chat')}
              >
                Chat with Advisor
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate('/dashboard')}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default Assessment;
