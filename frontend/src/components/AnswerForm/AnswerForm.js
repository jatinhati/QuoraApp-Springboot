import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { answerAPI } from '../../services/api';

const AnswerForm = ({ questionId, onAnswerSubmitted }) => {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please enter your answer');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      
      const answerData = {
        content: content.trim(),
        questionId: parseInt(questionId),
        userId: user.id
      };

      const response = await answerAPI.createAnswer(answerData);
      
      onAnswerSubmitted(response.data);
      setContent('');
    } catch (error) {
      setError('Failed to submit answer. Please try again.');
      console.error('Error submitting answer:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Answer</h3>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Your Answer:
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-control"
            placeholder="Write your answer here..."
            rows="6"
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Post Answer'}
        </button>
      </form>
    </div>
  );
};

export default AnswerForm;