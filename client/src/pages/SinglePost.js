import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { postAPI, commentAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import CommentCard from '../components/CommentCard';
import Toast from '../components/Toast';
import Loader from '../components/Loader';
import '../css/SinglePost.css';

const SinglePost = () => {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const { id } = useParams();
  const { user } = useAuth();
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [postRes, commentsRes] = await Promise.all([
        postAPI.getPost(id),
        commentAPI.getComments(id)
      ]);
      setPost(postRes.data.post);
      setComments(commentsRes.data.comments);
      if (user) {
        setLiked(postRes.data.post.likedBy?.includes(user.id));
      }
    } catch (error) {
      showToast('Failed to load post', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      showToast('Please login to like posts', 'error');
      return;
    }

    try {
      const res = await postAPI.likePost(id);
      setPost({ ...post, likes: res.data.likes });
      setLiked(res.data.liked);
    } catch (error) {
      showToast('Failed to like post', 'error');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      showToast('Please login to comment', 'error');
      return;
    }

    if (!commentText.trim()) {
      showToast('Comment cannot be empty', 'error');
      return;
    }

    try {
      const res = await commentAPI.createComment(id, { text: commentText });
      setComments([res.data.comment, ...comments]);
      setCommentText('');
      setPost({ ...post, commentsCount: post.commentsCount + 1 });
      showToast('Comment added successfully', 'success');
    } catch (error) {
      showToast('Failed to add comment', 'error');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentAPI.deleteComment(commentId);
      setComments(comments.filter(c => c._id !== commentId));
      setPost({ ...post, commentsCount: post.commentsCount - 1 });
      showToast('Comment deleted successfully', 'success');
    } catch (error) {
      showToast('Failed to delete comment', 'error');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const readingTime = (content) => {
    const words = content.split(' ').length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  if (loading) return <Loader />;
  if (!post) return <div className="container"><h2>Post not found</h2></div>;

  return (
    <div className="single-post">
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="post-header">
        <div className="container">
          <span className="post-category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="post-meta">
            <div className="author-info">
              <img src={post.author?.avatar} alt={post.author?.name} />
              <div>
                <p className="author-name">{post.author?.name}</p>
                <p className="post-date">{formatDate(post.createdAt)} • {readingTime(post.content)}</p>
              </div>
            </div>
            <button onClick={handleLike} className={`like-btn ${liked ? 'liked' : ''}`}>
              ❤️ {post.likes}
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <img src={post.image} alt={post.title} className="post-image" />
        <div className="post-content">
          <p>{post.content}</p>
        </div>

        <div className="comments-section">
          <h2>Comments ({post.commentsCount})</h2>

          {user ? (
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                rows="3"
              />
              <button type="submit" className="btn-primary">Post Comment</button>
            </form>
          ) : (
            <p className="login-prompt">Please login to comment</p>
          )}

          <div className="comments-list">
            {comments.length > 0 ? (
              comments.map(comment => (
                <CommentCard
                  key={comment._id}
                  comment={comment}
                  onDelete={handleDeleteComment}
                />
              ))
            ) : (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
