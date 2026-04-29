# Blogify - MERN Blog Platform with Comments

A complete full-stack blogging platform built with MongoDB, Express.js, React.js, and Node.js. Features include user authentication, blog post management, comments system, likes, dark mode, and more.

## Features

### Frontend
- ✅ Modern responsive UI with Vanilla CSS (no frameworks)
- ✅ User authentication (Register/Login with JWT)
- ✅ Home page with search and category filters
- ✅ Pagination for blog posts
- ✅ Create, Edit, Delete blog posts
- ✅ Single post view with full content
- ✅ Comments system (add/delete comments)
- ✅ Like posts functionality
- ✅ User dashboard with statistics
- ✅ Profile management (update avatar, change password)
- ✅ Dark mode toggle
- ✅ Toast notifications
- ✅ Protected routes
- ✅ Reading time estimate
- ✅ 404 page
- ✅ Fully responsive design

### Backend
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose
- ✅ JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes middleware
- ✅ CRUD operations for posts and comments
- ✅ Search and filter functionality
- ✅ Pagination support
- ✅ User authorization (only author can edit/delete)
- ✅ Comment count tracking
- ✅ Like system with user tracking

## Tech Stack

**Frontend:**
- React.js 18
- React Router DOM v6
- Axios
- Context API
- Vanilla CSS

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## Project Structure

```
blog-comments/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── BlogCard.js
│   │   │   ├── CommentCard.js
│   │   │   ├── Loader.js
│   │   │   ├── Toast.js
│   │   │   ├── Pagination.js
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/         # Page components
│   │   │   ├── Home.js
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── CreatePost.js
│   │   │   ├── EditPost.js
│   │   │   ├── SinglePost.js
│   │   │   ├── Profile.js
│   │   │   └── NotFound.js
│   │   ├── context/       # Context API
│   │   │   └── AuthContext.js
│   │   ├── hooks/         # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   └── useToast.js
│   │   ├── services/      # API services
│   │   │   └── api.js
│   │   ├── css/           # Vanilla CSS files
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.css
│   │   │   ├── Home.css
│   │   │   ├── BlogCard.css
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── PostForm.css
│   │   │   ├── SinglePost.css
│   │   │   ├── CommentCard.css
│   │   │   ├── Profile.css
│   │   │   ├── Loader.css
│   │   │   ├── Toast.css
│   │   │   ├── Pagination.css
│   │   │   └── NotFound.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── server/                # Node.js backend
    ├── config/
    │   └── db.js         # MongoDB connection
    ├── controllers/
    │   ├── authController.js
    │   ├── postController.js
    │   └── commentController.js
    ├── models/
    │   ├── User.js
    │   ├── Post.js
    │   └── Comment.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── postRoutes.js
    │   └── commentRoutes.js
    ├── middleware/
    │   └── auth.js       # JWT authentication
    ├── server.js         # Entry point
    ├── .env.example
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in server directory:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogify
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

5. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `PUT /api/auth/password` - Change password (protected)

### Posts
- `GET /api/posts` - Get all posts (with pagination, search, filter)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected, author only)
- `DELETE /api/posts/:id` - Delete post (protected, author only)
- `GET /api/posts/user` - Get user's posts (protected)
- `POST /api/posts/:id/like` - Like/unlike post (protected)
- `GET /api/posts/stats` - Get user stats (protected)

### Comments
- `GET /api/comments/:postId` - Get post comments
- `POST /api/comments/:postId` - Create comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected, author only)

## Usage Guide

### For Users

1. **Register/Login**: Create an account or login to access full features
2. **Browse Posts**: View all posts on home page, use search and filters
3. **Read Posts**: Click on any post to read full content
4. **Like Posts**: Click the heart button to like posts (requires login)
5. **Comment**: Add comments on posts (requires login)
6. **Create Posts**: Go to Dashboard → Create New Post
7. **Manage Posts**: Edit or delete your own posts from Dashboard
8. **Profile**: Update your avatar and change password
9. **Dark Mode**: Toggle dark mode using the moon/sun icon

### For Developers

1. **Add New Features**: Follow the MVC pattern in backend
2. **Create Components**: Add reusable components in `client/src/components`
3. **Add Pages**: Create new pages in `client/src/pages`
4. **Styling**: Use Vanilla CSS in `client/src/css`
5. **API Calls**: Add new API functions in `client/src/services/api.js`

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes (frontend & backend)
- Authorization checks (users can only edit/delete their own content)
- Input validation
- CORS enabled

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Author

Built with ❤️ using MERN Stack

## Support

For support, email your-email@example.com or open an issue in the repository.

---

**Happy Blogging! 📝**
