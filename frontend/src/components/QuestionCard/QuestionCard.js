import React from 'react';
import { Link } from 'react-router-dom';

const QuestionCard = ({ question }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200 mb-4">
      <div className="card-body">
        <div className="mb-4">
          <Link 
            to={`/question/${question.id}`} 
            className="text-lg font-semibold text-gray-900 hover:text-quora-red transition-colors duration-200 block mb-2 leading-tight"
          >
            {question.title}
          </Link>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>
              by {question.user?.username || 'Anonymous'}
            </span>
            <span>
              {formatDate(question.createdAt)}
            </span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-600 line-clamp-3 leading-relaxed">
            {question.content}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            {question.tags?.map(tag => (
              <span 
                key={tag.id} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
              >
                {tag.name}
              </span>
            ))}
          </div>
          
          <div className="text-sm text-gray-500">
            {question.answers?.length || 0} answer{question.answers?.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;