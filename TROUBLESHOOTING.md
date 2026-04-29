# Troubleshooting Guide - Blogify

Common issues and their solutions.

---

## Installation Issues

### Issue: npm install fails
**Error:** `npm ERR! code ENOENT`

**Solution:**
1. Make sure you're in the correct directory
2. Check if Node.js is installed: `node --version`
3. Delete `node_modules` and `package-lock.json`
4. Run `npm install` again

---

### Issue: Permission denied on Windows
**Error:** `EPERM: operation not permitted`

**Solution:**
1. Run terminal as Administrator
2. Or use: `npm install --no-optional`

---

## MongoDB Issues

### Issue: MongoDB connection failed
**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
1. Make sure MongoDB is running:
   - Windows: Check Services for "MongoDB"
   - Or start manually: `mongod`
2. Check MONGO_URI in `.env` file
3. If using MongoDB Atlas:
   - Check internet connection
   - Verify connection string
   - Whitelist your IP address

---

### Issue: Database not found
**Error:** `Database 'blogify' not found`

**Solution:**
- MongoDB creates database automatically on first write
- Just start the server and register a user
- Database will be created automatically

---

## Backend Issues

### Issue: Port already in use
**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
1. Change PORT in `.env` to different number (e.g., 5001)
2. Or kill the process using port 5000:
   - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
   - Mac/Linux: `lsof -ti:5000 | xargs kill`

---

### Issue: JWT token invalid
**Error:** `JsonWebTokenError: invalid token`

**Solution:**
1. Clear localStorage in browser
2. Login again to get new token
3. Check JWT_SECRET in `.env` matches

---

### Issue: CORS error
**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Make sure backend server is running
2. Check CORS is enabled in `server.js`
3. Verify API base URL in `client/src/services/api.js`

---

## Frontend Issues

### Issue: React app won't start
**Error:** `react-scripts: command not found`

**Solution:**
1. Make sure you're in `client` directory
2. Run `npm install` again
3. Check if `react-scripts` is in `package.json`

---

### Issue: Blank white screen
**Error:** No error, just blank page

**Solution:**
1. Open browser console (F12)
2. Check for JavaScript errors
3. Make sure backend is running
4. Check API base URL in `api.js`

---

### Issue: Cannot read property of undefined
**Error:** `TypeError: Cannot read property 'map' of undefined`

**Solution:**
1. Check if data is loading properly
2. Add loading states
3. Check API response format
4. Use optional chaining: `posts?.map()`

---

### Issue: Images not loading
**Error:** Broken image icons

**Solution:**
1. Use valid image URLs
2. Check CORS on image host
3. Use placeholder: `https://via.placeholder.com/800x400`
4. Check image URL in database

---

## Authentication Issues

### Issue: Can't login after registration
**Error:** `Invalid credentials`

**Solution:**
1. Check if user was created in database
2. Verify password is correct
3. Check bcrypt is working properly
4. Clear browser cache and try again

---

### Issue: Token not persisting
**Error:** Logged out after refresh

**Solution:**
1. Check localStorage in browser DevTools
2. Verify token is being saved
3. Check AuthContext is wrapping App
4. Make sure token is sent in API headers

---

### Issue: Protected routes not working
**Error:** Redirected to login even when logged in

**Solution:**
1. Check token in localStorage
2. Verify ProtectedRoute component
3. Check AuthContext loading state
4. Verify JWT middleware on backend

---

## API Issues

### Issue: 404 Not Found
**Error:** `Cannot GET /api/posts`

**Solution:**
1. Check backend server is running
2. Verify route is defined in routes file
3. Check route is imported in `server.js`
4. Verify API base URL

---

### Issue: 500 Internal Server Error
**Error:** `Internal Server Error`

**Solution:**
1. Check backend console for error details
2. Verify MongoDB connection
3. Check model schemas
4. Add try-catch blocks in controllers

---

### Issue: Request timeout
**Error:** `timeout of 5000ms exceeded`

**Solution:**
1. Check backend server is running
2. Verify network connection
3. Check MongoDB is responding
4. Increase timeout in axios config

---

## UI/UX Issues

### Issue: Dark mode not working
**Error:** Theme doesn't change

**Solution:**
1. Check localStorage for 'darkMode' key
2. Verify toggleDarkMode function
3. Check CSS classes are applied
4. Clear browser cache

---

### Issue: Toast notifications not showing
**Error:** No toast appears

**Solution:**
1. Check Toast component is rendered
2. Verify useToast hook is called
3. Check CSS for `.toast-container`
4. Look for z-index conflicts

---

### Issue: Pagination not working
**Error:** Can't navigate pages

**Solution:**
1. Check pagination state
2. Verify API returns pagination data
3. Check page parameter in API call
4. Verify totalPages calculation

---

## Performance Issues

### Issue: Slow page load
**Error:** Pages take long to load

**Solution:**
1. Check network tab in DevTools
2. Optimize images (use smaller sizes)
3. Add loading states
4. Implement lazy loading
5. Check MongoDB indexes

---

### Issue: Memory leak warning
**Error:** `Can't perform a React state update on unmounted component`

**Solution:**
1. Add cleanup in useEffect
2. Use AbortController for API calls
3. Check for memory leaks in components

---

## Database Issues

### Issue: Duplicate key error
**Error:** `E11000 duplicate key error`

**Solution:**
1. Email already exists - use different email
2. Check unique indexes in models
3. Drop and recreate collection if needed

---

### Issue: Validation error
**Error:** `ValidationError: Path 'title' is required`

**Solution:**
1. Check all required fields are sent
2. Verify model schema
3. Check form validation on frontend

---

## Build Issues

### Issue: Build fails
**Error:** `npm run build` fails

**Solution:**
1. Fix all ESLint warnings
2. Remove unused imports
3. Check for syntax errors
4. Update dependencies

---

### Issue: Build size too large
**Error:** Bundle size warning

**Solution:**
1. Use code splitting
2. Lazy load components
3. Optimize images
4. Remove unused dependencies

---

## Browser Issues

### Issue: Works in Chrome but not Safari
**Error:** Features not working in Safari

**Solution:**
1. Check browser compatibility
2. Add polyfills if needed
3. Test CSS vendor prefixes
4. Check localStorage support

---

### Issue: Console errors in production
**Error:** Errors only in production build

**Solution:**
1. Check environment variables
2. Verify API URLs
3. Test production build locally
4. Check source maps

---

## Common Mistakes

### 1. Wrong directory
- Make sure you're in correct folder
- `cd server` for backend
- `cd client` for frontend

### 2. Backend not running
- Always start backend before frontend
- Check `http://localhost:5000` is accessible

### 3. Environment variables
- Copy `.env.example` to `.env`
- Update values for your setup
- Restart server after changing `.env`

### 4. MongoDB not running
- Start MongoDB service
- Or use MongoDB Atlas
- Check connection string

### 5. Port conflicts
- Change ports if already in use
- Update in both backend and frontend

---

## Debug Tips

### 1. Check Browser Console
- Press F12
- Look for errors in Console tab
- Check Network tab for API calls

### 2. Check Backend Logs
- Look at terminal running backend
- Check for error messages
- Add console.log for debugging

### 3. Check Database
- Use MongoDB Compass
- Or mongo shell
- Verify data is saved correctly

### 4. Test API with Postman
- Test endpoints individually
- Check request/response
- Verify authentication

### 5. Clear Everything
- Clear browser cache
- Clear localStorage
- Delete node_modules
- Reinstall dependencies

---

## Still Having Issues?

1. Check all files are created correctly
2. Verify folder structure matches documentation
3. Make sure all dependencies are installed
4. Check Node.js and MongoDB versions
5. Read error messages carefully
6. Search error on Google/Stack Overflow

---

## Getting Help

If you're still stuck:

1. Check the error message carefully
2. Look in browser console (F12)
3. Check backend terminal logs
4. Verify all steps in QUICKSTART.md
5. Test with fresh installation
6. Check GitHub issues (if applicable)

---

## Useful Commands

### Check versions
```bash
node --version
npm --version
mongod --version
```

### Clear npm cache
```bash
npm cache clean --force
```

### Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Check running processes
```bash
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000
```

### MongoDB commands
```bash
# Start MongoDB
mongod

# Connect to MongoDB
mongo

# Show databases
show dbs

# Use database
use blogify

# Show collections
show collections
```

---

**Remember:** Most issues are due to:
1. Backend not running
2. MongoDB not connected
3. Wrong directory
4. Missing dependencies
5. Port conflicts

Always check these first! 🔍
