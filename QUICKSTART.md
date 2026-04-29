# Quick Start Guide - Blogify

## Prerequisites
- Node.js installed (v14+)
- MongoDB installed and running OR MongoDB Atlas account

## Step 1: Install Backend Dependencies

Open terminal in project root:

```bash
cd server
npm install
```

## Step 2: Configure Environment

The `.env` file is already created in the `server` folder with default values:
- PORT: 5000
- MONGO_URI: mongodb://localhost:27017/blogify
- JWT_SECRET: (default provided)

**If using MongoDB Atlas:**
Update `MONGO_URI` in `server/.env` with your Atlas connection string.

## Step 3: Start Backend Server

```bash
# From server directory
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected Successfully
```

## Step 4: Install Frontend Dependencies

Open a NEW terminal window:

```bash
cd client
npm install
```

## Step 5: Start Frontend

```bash
# From client directory
npm start
```

Browser will automatically open at `http://localhost:3000`

## Step 6: Test the Application

1. **Register a new account**
   - Click "Register" in navbar
   - Fill in name, email, password
   - You'll be redirected to Dashboard

2. **Create your first post**
   - Click "Create New Post" button
   - Fill in title, category, content
   - Optionally add image URL
   - Click "Publish Post"

3. **View your post**
   - Go to Home page
   - See your post in the grid
   - Click "Read More" to view full post

4. **Add a comment**
   - On single post page
   - Write a comment in the textarea
   - Click "Post Comment"

5. **Like a post**
   - Click the heart button
   - See the like count increase

6. **Try Dark Mode**
   - Click the moon icon in navbar
   - Toggle between light and dark themes

## Default Ports

- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:3000`

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running locally: `mongod`
- Or use MongoDB Atlas connection string

### Port Already in Use
- Change PORT in `server/.env`
- Or kill the process using the port

### Module Not Found
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## API Testing (Optional)

You can test API endpoints using Postman or curl:

### Register User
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

## Production Deployment

### Backend (Heroku, Railway, Render)
1. Set environment variables
2. Change `MONGO_URI` to production database
3. Change `JWT_SECRET` to secure random string
4. Set `NODE_ENV=production`

### Frontend (Vercel, Netlify)
1. Update API base URL in `client/src/services/api.js`
2. Build: `npm run build`
3. Deploy the `build` folder

## Need Help?

Check the main README.md for detailed documentation.

---

**Enjoy building with Blogify! 🚀**
