import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { userAPI, feedAPI, tagAPI } from '../../services/api';
import QuestionCard from '../../components/QuestionCard/QuestionCard';

const UserProfile = () => {
  const { user } = useAuth();
  const [userFeed, setUserFeed] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('feed');

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [feedResponse, tagsResponse] = await Promise.all([
        feedAPI.getUserFeed(user.id, 0, 20),
        tagAPI.getAllTags()
      ]);

      setUserFeed(feedResponse.data);
      setTags(tagsResponse.data);
    } catch (error) {
      setError('Failed to load user profile');
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowTag = async (tagId) => {
    try {
      await userAPI.followTag(user.id, tagId);
      // Refresh feed after following a tag
      const feedResponse = await feedAPI.getUserFeed(user.id, 0, 20);
      setUserFeed(feedResponse.data);
    } catch (error) {
      console.error('Error following tag:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading user profile...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="py-6">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="card mb-6">
            <div className="card-body">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-quora-red text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{user?.username}</h1>
                  <p className="text-gray-500 mt-1">
                    Member since {new Date(user?.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-6">
            <div className="flex border-b border-gray-200">
              <button 
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === 'feed' 
                    ? 'text-quora-red border-b-2 border-quora-red bg-red-50' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('feed')}
              >
                Feed ({userFeed.length})
              </button>
              <button 
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === 'tags' 
                    ? 'text-quora-red border-b-2 border-quora-red bg-red-50' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('tags')}
              >
                Follow Tags
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              {activeTab === 'feed' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Personalized Feed</h2>
                  <p className="text-gray-600 mb-6">
                    Questions from topics you follow and general popular content.
                  </p>
                  
                  {userFeed.length > 0 ? (
                    <div className="space-y-4">
                      {userFeed.map(question => (
                        <QuestionCard key={question.id} question={question} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-lg">Your feed is empty. Follow some tags to see relevant questions!</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'tags' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Follow Topics</h2>
                  <p className="text-gray-600 mb-6">
                    Follow tags to get personalized content in your feed.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tags.map(tag => (
                      <div key={tag.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:shadow-sm transition-shadow">
                        <div>
                          <h3 className="font-medium text-gray-900">{tag.name}</h3>
                          <p className="text-sm text-gray-500">
                            Questions about {tag.name.toLowerCase()}
                          </p>
                        </div>
                        <button 
                          onClick={() => handleFollowTag(tag.id)}
                          className="btn btn-primary btn-sm"
                        >
                          Follow
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;