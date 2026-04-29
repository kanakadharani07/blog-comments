# ✅ Getting Started Checklist

Follow this checklist to get Blogify up and running!

---

## Prerequisites Check

- [ ] Node.js installed (v14 or higher)
  - Check: `node --version`
  - Download: https://nodejs.org

- [ ] npm installed
  - Check: `npm --version`
  - Comes with Node.js

- [ ] MongoDB installed OR MongoDB Atlas account
  - Local: https://www.mongodb.com/try/download/community
  - Cloud: https://www.mongodb.com/cloud/atlas

---

## Installation Steps

### Step 1: Install Backend
- [ ] Open terminal in project root
- [ ] Run: `cd server`
- [ ] Run: `npm install`
- [ ] Wait for installation to complete
- [ ] Check for any errors

### Step 2: Configure Environment
- [ ] Check `server/.env` file exists
- [ ] Verify MongoDB connection string
- [ ] Update JWT_SECRET if needed
- [ ] Save the file

### Step 3: Install Frontend
- [ ] Open NEW terminal window
- [ ] Run: `cd client`
- [ ] Run: `npm install`
- [ ] Wait for installation to complete
- [ ] Check for any errors

---

## Running the Application

### Step 4: Start MongoDB
- [ ] Start MongoDB service
  - Windows: Check Services
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`
- [ ] OR use MongoDB Atlas (already running)

### Step 5: Start Backend Server
- [ ] In terminal (from server directory)
- [ ] Run: `npm run dev`
- [ ] Wait for: "Server running on port 5000"
- [ ] Wait for: "MongoDB Connected Successfully"
- [ ] Keep this terminal open

### Step 6: Start Frontend
- [ ] In NEW terminal (from client directory)
- [ ] Run: `npm start`
- [ ] Browser opens automatically at http://localhost:3000
- [ ] Keep this terminal open

---

## First Time Setup

### Step 7: Create Your Account
- [ ] Click "Register" in navbar
- [ ] Fill in your details:
  - Name: Your Name
  - Email: your@email.com
  - Password: (min 6 characters)
- [ ] Click "Register" button
- [ ] See success message
- [ ] Redirected to Dashboard

### Step 8: Create Your First Post
- [ ] Click "Create New Post" button
- [ ] Fill in the form:
  - Title: "My First Blog Post"
  - Category: Choose any
  - Image URL: (optional) https://via.placeholder.com/800x400
  - Content: Write something
- [ ] Click "Publish Post" button
- [ ] See success message
- [ ] Post appears in Dashboard

### Step 9: View Your Post
- [ ] Click "View" button
- [ ] See your full post
- [ ] Try the like button
- [ ] Add a comment
- [ ] Test all features

---

## Verification Checklist

### Backend Working?
- [ ] Terminal shows "Server running on port 5000"
- [ ] Terminal shows "MongoDB Connected Successfully"
- [ ] No error messages in terminal
- [ ] Can access http://localhost:5000

### Frontend Working?
- [ ] Browser opened automatically
- [ ] Can see Blogify homepage
- [ ] No errors in browser console (F12)
- [ ] Can navigate between pages

### Database Working?
- [ ] Can register new user
- [ ] Can login
- [ ] Can create posts
- [ ] Data persists after refresh

---

## Quick Test

### Test All Features (5 minutes)
- [ ] Register account ✅
- [ ] Login ✅
- [ ] Create post ✅
- [ ] View post ✅
- [ ] Like post ✅
- [ ] Add comment ✅
- [ ] Edit post ✅
- [ ] Update profile ✅
- [ ] Toggle dark mode ✅
- [ ] Search posts ✅
- [ ] Filter by category ✅
- [ ] Logout ✅

---

## Troubleshooting

### If Backend Won't Start:
- [ ] Check MongoDB is running
- [ ] Check port 5000 is free
- [ ] Check .env file exists
- [ ] Run `npm install` again

### If Frontend Won't Start:
- [ ] Check backend is running first
- [ ] Check port 3000 is free
- [ ] Run `npm install` again
- [ ] Clear browser cache

### If Can't Connect to Database:
- [ ] Check MongoDB is running
- [ ] Check MONGO_URI in .env
- [ ] Try MongoDB Atlas instead
- [ ] Check firewall settings

---

## Next Steps

### After Everything Works:
- [ ] Read README.md for full documentation
- [ ] Check FEATURES_DEMO.md for testing guide
- [ ] Review API_DOCUMENTATION.md for API details
- [ ] Explore the code and customize!

---

## Quick Commands Reference

### Backend
```bash
cd server
npm install          # Install dependencies
npm run dev          # Start development server
npm start            # Start production server
```

### Frontend
```bash
cd client
npm install          # Install dependencies
npm start            # Start development server
npm run build        # Build for production
```

### MongoDB
```bash
mongod               # Start MongoDB
mongo                # Connect to MongoDB shell
```

---

## URLs to Remember

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Docs:** http://localhost:5000/api

---

## Need Help?

1. ✅ Check TROUBLESHOOTING.md
2. ✅ Read QUICKSTART.md
3. ✅ Review error messages
4. ✅ Check browser console (F12)
5. ✅ Check terminal logs

---

## Success Indicators

You'll know everything is working when:

✅ Both terminals show no errors
✅ Browser shows Blogify homepage
✅ Can register and login
✅ Can create and view posts
✅ Can add comments
✅ Dark mode works
✅ All pages load correctly

---

## 🎉 You're Ready!

Once all checkboxes are checked, you have a fully functional MERN blog platform!

**Enjoy building with Blogify!** 🚀

---

**Estimated Setup Time:** 10-15 minutes
**Difficulty Level:** Beginner Friendly
**Support:** Check documentation files
