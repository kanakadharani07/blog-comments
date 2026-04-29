import React, { useState, useEffect } from 'react';
import { postAPI } from '../services/api';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import '../css/Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });

  const categories = ['All', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Business', 'Other'];

  useEffect(() => {
    fetchPosts();
  }, [search, category, pagination.page]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await postAPI.getPosts({
        page: pagination.page,
        search,
        category: category === 'All' ? '' : category
      });
      setPosts(res.data.posts);
      setPagination(res.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPagination({ ...pagination, page: 1 });
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPagination({ ...pagination, page: 1 });
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>Welcome to Blogify</h1>
          <p>Discover amazing stories and share your thoughts</p>
        </div>
      </div>

      <div className="container">
        <div className="filters">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={handleSearch}
            className="search-input"
          />
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`category-btn ${category === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : posts.length > 0 ? (
          <>
            <div className="posts-grid">
              {posts.map(post => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
            {pagination.pages > 1 && (
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                onPageChange={(page) => setPagination({ ...pagination, page })}
              />
            )}
          </>
        ) : (
          <div className="no-posts">
            <h2>No posts found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
