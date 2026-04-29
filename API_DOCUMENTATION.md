# API Documentation - Blogify

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### 1. Register User
**POST** `/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://via.placeholder.com/150"
  }
}
```

---

### 2. Login User
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://via.placeholder.com/150"
  }
}
```

---

### 3. Get Current User
**GET** `/auth/me` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://via.placeholder.com/150",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Update Profile
**PUT** `/auth/profile` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "name": "John Smith",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Smith",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar.jpg"
  }
}
```

---

### 5. Change Password
**PUT** `/auth/password` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "currentPassword": "123456",
  "newPassword": "newpass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

## Post Endpoints

### 1. Get All Posts
**GET** `/posts`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Posts per page (default: 9)
- `search` (optional): Search by title
- `category` (optional): Filter by category

**Example:**
```
GET /posts?page=1&limit=9&search=react&category=Technology
```

**Response (200):**
```json
{
  "success": true,
  "posts": [
    {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "title": "Getting Started with React",
      "slug": "getting-started-with-react-1234567890",
      "content": "React is a JavaScript library...",
      "image": "https://via.placeholder.com/800x400",
      "category": "Technology",
      "author": {
        "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
        "name": "John Doe",
        "avatar": "https://via.placeholder.com/150"
      },
      "commentsCount": 5,
      "likes": 10,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 9,
    "total": 25,
    "pages": 3
  }
}
```

---

### 2. Get Single Post
**GET** `/posts/:id`

**Response (200):**
```json
{
  "success": true,
  "post": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "Getting Started with React",
    "slug": "getting-started-with-react-1234567890",
    "content": "React is a JavaScript library...",
    "image": "https://via.placeholder.com/800x400",
    "category": "Technology",
    "author": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "avatar": "https://via.placeholder.com/150",
      "email": "john@example.com"
    },
    "commentsCount": 5,
    "likes": 10,
    "likedBy": ["user_id_1", "user_id_2"],
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 3. Create Post
**POST** `/posts` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "My New Blog Post",
  "content": "This is the content of my blog post...",
  "image": "https://via.placeholder.com/800x400",
  "category": "Technology"
}
```

**Response (201):**
```json
{
  "success": true,
  "post": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "My New Blog Post",
    "slug": "my-new-blog-post-1234567890",
    "content": "This is the content of my blog post...",
    "image": "https://via.placeholder.com/800x400",
    "category": "Technology",
    "author": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "avatar": "https://via.placeholder.com/150"
    },
    "commentsCount": 0,
    "likes": 0,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Update Post
**PUT** `/posts/:id` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "Updated Blog Post Title",
  "content": "Updated content...",
  "image": "https://via.placeholder.com/800x400",
  "category": "Lifestyle"
}
```

**Response (200):**
```json
{
  "success": true,
  "post": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "Updated Blog Post Title",
    "content": "Updated content...",
    "category": "Lifestyle",
    ...
  }
}
```

---

### 5. Delete Post
**DELETE** `/posts/:id` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

### 6. Get User Posts
**GET** `/posts/user` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "posts": [
    {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "title": "My Blog Post",
      "category": "Technology",
      "commentsCount": 5,
      "likes": 10,
      ...
    }
  ]
}
```

---

### 7. Like/Unlike Post
**POST** `/posts/:id/like` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "likes": 11,
  "liked": true
}
```

---

### 8. Get User Stats
**GET** `/posts/stats` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalPosts": 5,
    "totalComments": 12,
    "totalLikes": 45
  }
}
```

---

## Comment Endpoints

### 1. Get Post Comments
**GET** `/comments/:postId`

**Response (200):**
```json
{
  "success": true,
  "comments": [
    {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "text": "Great post!",
      "user": {
        "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
        "name": "Jane Smith",
        "avatar": "https://via.placeholder.com/150"
      },
      "post": "64f5a1b2c3d4e5f6g7h8i9j0",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Create Comment
**POST** `/comments/:postId` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "text": "This is my comment"
}
```

**Response (201):**
```json
{
  "success": true,
  "comment": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "text": "This is my comment",
    "user": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "avatar": "https://via.placeholder.com/150"
    },
    "post": "64f5a1b2c3d4e5f6g7h8i9j0",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 3. Delete Comment
**DELETE** `/comments/:id` 🔒

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Comment deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Not authorized to update this post"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Post not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server error message"
}
```

---

## Categories

Available categories:
- Technology
- Lifestyle
- Travel
- Food
- Health
- Business
- Other

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"123456"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'
```

### Get Posts
```bash
curl http://localhost:5000/api/posts
```

### Create Post (with token)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Post","content":"Test content","category":"Technology"}'
```

---

## Rate Limiting

Currently no rate limiting implemented. Consider adding in production.

## CORS

CORS is enabled for all origins in development. Configure for production.

---

**API Version:** 1.0.0  
**Last Updated:** 2024
