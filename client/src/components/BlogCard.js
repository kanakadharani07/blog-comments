import React from 'react';
import { Link } from 'react-router-dom';
import '../css/BlogCard.css';

const BlogCard = ({ post }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const readingTime = (content) => {
    const words = content.split(' ').length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  return (
    <div className="blog-card">
      <img src={post.image} alt={post.title} className="blog-card-image" />
      <div className="blog-card-content">
        <span className="blog-card-category">{post.category}</span>
        <h3 className="blog-card-title">{post.title}</h3>
        <p className="blog-card-excerpt">
          {post.content.substring(0, 120)}...
        </p>
        <div className="blog-card-footer">
          <div className="blog-card-author">
            <img src={post.author?.avatar} alt={post.author?.name} />
            <span>{post.author?.name}</span>
          </div>
          <div className="blog-card-meta">
            <span>{formatDate(post.createdAt)}</span>
            <span>•</span>
            <span>{readingTime(post.content)}</span>
          </div>
        </div>
        <Link to={`/post/${post._id}`} className="blog-card-link">
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
