import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { questionAPI, answerAPI } from '../../services/api';
import AnswerCard from '../../components/AnswerCard/AnswerCard';
import AnswerForm from '../../components/AnswerForm/AnswerForm';

const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQuestionData();
  }, [id]);

  const fetchQuestionData = async () => {
    try {
      setLoading(true);
      const [questionResponse, answersResponse] = await Promise.all([
        questionAPI.getQuestionById(id),
        answerAPI.getAnswersByQuestionId(id, 0, 20)
      ]);

      setQuestion(questionResponse.data);
      setAnswers(answersResponse.data);
    } catch (error) {
      setError('Failed to load question');
      console.error('Error fetching question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSubmitted = (newAnswer) => {
    setAnswers(prev => [newAnswer, ...prev]);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading question...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!question) {
    return <div className="error">Question not found</div>;
  }

  return (
    <div className="py-6">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="card mb-8">
            <div className="card-body">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  {question.title}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>
                    Asked by {question.user?.username || 'Anonymous'}
                  </span>
                  <span>
                    {formatDate(question.createdAt)}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {question.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {question.tags?.map(tag => (
                  <span 
                    key={tag.id} 
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="mb-6 pb-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  {answers.length} Answer{answers.length !== 1 ? 's' : ''}
                </h2>
              </div>

              <AnswerForm 
                questionId={question.id} 
                onAnswerSubmitted={handleAnswerSubmitted}
              />

              <div className="space-y-6">
                {answers.map(answer => (
                  <AnswerCard key={answer.id} answer={answer} />
                ))}
              </div>

              {answers.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    No answers yet. Be the first to answer this question!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetail;