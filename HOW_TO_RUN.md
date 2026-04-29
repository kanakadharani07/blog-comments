# 🚀 HOW TO RUN BLOGIFY

## Quick Start (2 Steps)

### Step 1: Start Backend Server
1. Double-click `start-backend.bat`
2. Wait for message: "Server running on port 5000"
3. Wait for message: "MongoDB Connected Successfully"
4. **Keep this window open!**

### Step 2: Start Frontend
1. Double-click `start-frontend.bat`
2. Browser will open automatically at http://localhost:3000
3. **Keep this window open!**

---

## ⚠️ IMPORTANT: MongoDB Must Be Running!

### Option 1: Local MongoDB
- Make sure MongoDB service is running on your computer
- Windows: Check Services for "MongoDB"
- Or start manually: Open terminal and run `mongod`

### Option 2: MongoDB Atlas (Cloud)
- Already configured in `.env` file
- No need to start anything
- Just make sure you have internet connection

---

## 🎯 What You Should See

### Backend Terminal:
```
Server running on port 5000
MongoDB Connected Successfully
```

### Frontend Browser:
- Blogify homepage with "Welcome to Blogify"
- Navbar with Home, Login, Register
- Hero section with blue gradient

---

## ✅ First Time Setup

1. Click "Register" in navbar
2. Create your account
3. You'll be redirected to Dashboard
4. Click "Create New Post"
5. Fill in the form and publish
6. View your post on the homepage!

---

## 🛑 How to Stop

- Press `Ctrl + C` in both terminal windows
- Or just close the terminal windows

---

## 📝 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Test:** http://localhost:5000/api

---

## ❌ Common Issues

### Issue: "Port 5000 already in use"
**Solution:** 
- Close any other programs using port 5000
- Or change PORT in `server/.env` to 5001

### Issue: "MongoDB connection failed"
**Solution:**
- Make sure MongoDB is running
- Check MONGO_URI in `server/.env`
- Or use MongoDB Atlas

### Issue: "Cannot find module"
**Solution:**
- Run `install.bat` again
- Or manually: `cd server && npm install` then `cd client && npm install`

---

## 🎉 You're All Set!

Once both servers are running:
1. Go to http://localhost:3000
2. Register a new account
3. Start creating blog posts!

**Need more help?** Check TROUBLESHOOTING.md

---

**Happy Blogging! 📝**
