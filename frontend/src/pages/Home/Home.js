import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { questionAPI, tagAPI } from '../../services/api';
import QuestionCard from '../../components/QuestionCard/QuestionCard';
import TagList from '../../components/TagList/TagList';

const Home = () => {
  const [questions, setQuestions] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [questionsResponse, tagsResponse] = await Promise.all([
        questionAPI.getAllQuestions(0, 10),
        tagAPI.getAllTags()
      ]);
      
      setQuestions(questionsResponse.data);
      setTags(tagsResponse.data);
      setHasMore(questionsResponse.data.length === 10);
    } catch (error) {
      setError('Failed to load data');
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreQuestions = async () => {
    try {
      const nextPage = page + 1;
      const response = await questionAPI.getAllQuestions(nextPage, 10);
      const newQuestions = response.data;
      
      setQuestions(prev => [...prev, ...newQuestions]);
      setPage(nextPage);
      setHasMore(newQuestions.length === 10);
    } catch (error) {
      console.error('Error loading more questions:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="py-6">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="card sticky top-20">
              <div className="card-body">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Tags</h3>
                <TagList tags={tags} />
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Questions</h2>
              <Link to="/ask" className="btn btn-primary">
                Ask Question
              </Link>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="space-y-4">
              {questions.map(question => (
                <QuestionCard key={question.id} question={question} />
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-8">
                <button onClick={loadMoreQuestions} className="btn btn-secondary">
                  Load More Questions
                </button>
              </div>
            )}

            {questions.length === 0 && !loading && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
                  <p className="text-gray-500 mb-6">Be the first to ask a question!</p>
                  <Link to="/ask" className="btn btn-primary">
                    Ask the First Question
                  </Link>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;