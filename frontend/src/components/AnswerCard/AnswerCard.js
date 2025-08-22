import React, { useState, useEffect } from 'react';
import { commentAPI } from '../../services/api';
import CommentCard from '../CommentCard/CommentCard';
import CommentForm from '../CommentForm/CommentForm';

const AnswerCard = ({ answer }) => {
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const fetchComments = async () => {
    if (comments.length > 0) return; // Already loaded
    
    try {
      setLoading(true);
      const response = await commentAPI.getCommentsByAnswerId(answer.id, 0, 10);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowComments = () => {
    setShowComments(!showComments);
    if (!showComments) {
      fetchComments();
    }
  };

  const handleCommentSubmitted = (newComment) => {
    setComments(prev => [newComment, ...prev]);
    setShowComments(true);
  };

  return (
    <div className="border-b border-gray-200 pb-6 last:border-b-0">
      <div className="mb-4">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span className="font-medium text-gray-900">
            {answer.user?.username || 'Anonymous'}
          </span>
          <span>
            {formatDate(answer.createdAt)}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 leading-relaxed">
          {answer.content}
        </p>
      </div>

      <div className="flex items-center space-x-6 mb-4">
        <button 
          onClick={handleShowComments}
          className="text-sm text-gray-500 hover:text-quora-red transition-colors"
        >
          {comments.length} Comment{comments.length !== 1 ? 's' : ''}
        </button>
        <button 
          onClick={() => setShowCommentForm(!showCommentForm)}
          className="text-sm text-gray-500 hover:text-quora-red transition-colors"
        >
          Add Comment
        </button>
      </div>

      {showCommentForm && (
        <CommentForm 
          answerId={answer.id}
          onCommentSubmitted={handleCommentSubmitted}
          onCancel={() => setShowCommentForm(false)}
        />
      )}

      {showComments && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          {loading ? (
            <div className="loading">Loading comments...</div>
          ) : (
            <div className="ml-4 space-y-4">
              {comments.map(comment => (
                <CommentCard key={comment.id} comment={comment} />
              ))}
              {comments.length === 0 && (
                <p className="text-gray-500 italic ml-4">No comments yet.</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AnswerCard;