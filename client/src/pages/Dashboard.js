import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';
import Loader from '../components/Loader';
import '../css/Dashboard.css';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({ totalPosts: 0, totalComments: 0, totalLikes: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [postsRes, statsRes] = await Promise.all([
        postAPI.getUserPosts(),
        postAPI.getStats()
      ]);
      setPosts(postsRes.data.posts);
      setStats(statsRes.data.stats);
    } catch (error) {
      showToast('Failed to load dashboard', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await postAPI.deletePost(id);
      setPosts(posts.filter(post => post._id !== id));
      showToast('Post deleted successfully', 'success');
    } catch (error) {
      showToast('Failed to delete post', 'error');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="dashboard">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="container">
        <div className="dashboard-header">
          <h1>My Dashboard</h1>
          <Link to="/create" className="btn-primary">Create New Post</Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-info">
              <h3>{stats.totalPosts}</h3>
              <p>Total Posts</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-info">
              <h3>{stats.totalComments}</h3>
              <p>Comments Made</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">❤️</div>
            <div className="stat-info">
              <h3>{stats.totalLikes}</h3>
              <p>Total Likes</p>
            </div>
          </div>
        </div>

        <div className="dashboard-posts">
          <h2>My Posts</h2>
          {posts.length > 0 ? (
            <div className="posts-table">
              {posts.map(post => (
                <div key={post._id} className="post-row">
                  <img src={post.image} alt={post.title} />
                  <div className="post-details">
                    <h3>{post.title}</h3>
                    <p>{post.category} • {post.commentsCount} comments • {post.likes} likes</p>
                  </div>
                  <div className="post-actions">
                    <button onClick={() => navigate(`/post/${post._id}`)} className="btn-view">
                      View
                    </button>
                    <button onClick={() => navigate(`/edit/${post._id}`)} className="btn-edit">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(post._id)} className="btn-delete">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-posts">
              <p>You haven't created any posts yet.</p>
              <Link to="/create" className="btn-primary">Create Your First Post</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
