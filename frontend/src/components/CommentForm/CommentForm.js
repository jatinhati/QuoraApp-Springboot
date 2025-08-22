import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { commentAPI, userAPI } from '../../services/api';

const CommentForm = ({ 
  answerId, 
  parentCommentId, 
  onCommentSubmitted, 
  onCancel, 
  isReply = false 
}) => {
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Please enter your comment');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      
      const commentData = {
        content: content.trim(),
        answerId: answerId || null,
        parentCommentId: parentCommentId || null
      };

      const response = await commentAPI.createComment(commentData);
      
      onCommentSubmitted(response.data);
      setContent('');
    } catch (error) {
      setError('Failed to submit comment. Please try again.');
      console.error('Error submitting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`${isReply ? 'bg-white border border-gray-200 ml-6' : 'bg-gray-50'} rounded-lg p-4`}>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-control"
            placeholder={isReply ? "Write a reply..." : "Add a comment..."}
            rows="3"
            required
          />
        </div>

        <div className="flex items-center space-x-3">
          <button 
            type="submit" 
            className="btn btn-primary btn-sm"
            disabled={submitting}
          >
            {submitting ? 'Posting...' : (isReply ? 'Reply' : 'Comment')}
          </button>
          {onCancel && (
            <button 
              type="button" 
              onClick={onCancel}
              className="btn btn-secondary btn-sm"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CommentForm;