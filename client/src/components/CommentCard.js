import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../css/CommentCard.css';

const CommentCard = ({ comment, onDelete }) => {
  const { user } = useAuth();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="comment-card">
      <div className="comment-header">
        <img src={comment.user?.avatar} alt={comment.user?.name} className="comment-avatar" />
        <div className="comment-info">
          <h4>{comment.user?.name}</h4>
          <span>{formatDate(comment.createdAt)}</span>
        </div>
        {user && user.id === comment.user?._id && (
          <button onClick={() => onDelete(comment._id)} className="btn-delete-comment">
            Delete
          </button>
        )}
      </div>
      <p className="comment-text">{comment.text}</p>
    </div>
  );
};

export default CommentCard;
