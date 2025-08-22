import React, { useState, useEffect } from 'react';
import { commentAPI } from '../../services/api';
import CommentForm from '../CommentForm/CommentForm';

const CommentCard = ({ comment, level = 0 }) => {
  const [replies, setReplies] = useState([]);
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const fetchReplies = async () => {
    if (replies.length > 0) return;
    
    try {
      setLoading(true);
      const response = await commentAPI.getRepliesByCommentId(comment.id, 0, 10);
      setReplies(response.data);
    } catch (error) {
      console.error('Error fetching replies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowReplies = () => {
    setShowReplies(!showReplies);
    if (!showReplies) {
      fetchReplies();
    }
  };

  const handleReplySubmitted = (newReply) => {
    setReplies(prev => [newReply, ...prev]);
    setShowReplies(true);
    setShowReplyForm(false);
  };

  const maxLevel = 3; // Limit nesting depth

  return (
    <div className={`${level > 0 ? 'ml-6 border-l-2 border-gray-100 pl-4' : ''} mb-4`}>
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex items-center space-x-2 mb-2 text-xs text-gray-500">
          <span className="font-medium text-gray-900">
            {comment.user?.username || 'Anonymous'}
          </span>
          <span>
            {formatDate(comment.createdAt)}
          </span>
        </div>
        
        <div className="mb-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            {comment.content}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {level < maxLevel && (
            <button 
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="text-xs text-gray-500 hover:text-quora-red transition-colors"
            >
              Reply
            </button>
          )}
          {replies.length > 0 && (
            <button 
              onClick={handleShowReplies}
              className="text-xs text-gray-500 hover:text-quora-red transition-colors"
            >
              {showReplies ? 'Hide' : 'Show'} {replies.length} repl{replies.length === 1 ? 'y' : 'ies'}
            </button>
          )}
        </div>
      </div>

      {showReplyForm && level < maxLevel && (
        <div className="mt-3">
          <CommentForm 
            parentCommentId={comment.id}
            onCommentSubmitted={handleReplySubmitted}
            onCancel={() => setShowReplyForm(false)}
            isReply={true}
          />
        </div>
      )}

      {showReplies && (
        <div className="mt-3">
          {loading ? (
            <div className="loading">Loading replies...</div>
          ) : (
            <div className="space-y-3">
              {replies.map(reply => (
                <CommentCard 
                  key={reply.id} 
                  comment={reply} 
                  level={level + 1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CommentCard;