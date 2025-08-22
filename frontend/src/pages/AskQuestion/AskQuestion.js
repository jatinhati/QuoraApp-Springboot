import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { questionAPI, tagAPI } from '../../services/api';

const AskQuestion = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const response = await tagAPI.getAllTags();
      setTags(response.data);
    } catch (error) {
      setError('Failed to load tags');
      console.error('Error fetching tags:', error);
    }
  };

  const handleTagToggle = (tagId) => {
    setSelectedTags(prev => 
      prev.includes(tagId) 
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a question title');
      return;
    }
    
    if (!content.trim()) {
      setError('Please enter question details');
      return;
    }
    
    try {
      setSubmitting(true);
      setError('');
      
      const questionData = {
        title: title.trim(),
        content: content.trim(),
        userId: user.id,
        tagIds: selectedTags
      };

      const response = await questionAPI.createQuestion(questionData);
      
      // Navigate to the newly created question
      navigate(`/question/${response.data.id}`);
    } catch (error) {
      setError('Failed to create question. Please try again.');
      console.error('Error creating question:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-6">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="card">
            <div className="card-body">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Ask a Question</h1>
                <p className="text-gray-600 mt-2">Get help from the community by asking a clear, detailed question.</p>
              </div>

              {error && <div className="error">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Question Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-control"
                    placeholder="What's your question? Be specific."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                    Question Details
                  </label>
                  <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="form-control"
                    placeholder="Provide more details about your question. Include what you've tried and what you're looking for."
                    rows="8"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Tags (select relevant topics)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => handleTagToggle(tag.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          selectedTags.includes(tag.id)
                            ? 'bg-quora-red text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tag.name}
                      </button>
                    ))}
                  </div>
                  {selectedTags.length === 0 && (
                    <p className="text-sm text-gray-500 mt-2 italic">
                      Select at least one tag to help categorize your question.
                    </p>
                  )}
                </div>

                <div className="flex space-x-4 pt-6 border-t border-gray-200">
                  <button 
                    type="submit" 
                    className="btn btn-primary flex-1 sm:flex-none"
                    disabled={submitting}
                  >
                    {submitting ? 'Publishing...' : 'Publish Question'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => navigate('/')}
                    className="btn btn-secondary flex-1 sm:flex-none"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AskQuestion;