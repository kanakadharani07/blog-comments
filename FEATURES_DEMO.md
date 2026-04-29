# Features Demo Guide

Test all features of Blogify in order:

## 1. Home Page (Public)
- [ ] Visit `http://localhost:3000`
- [ ] See hero section with "Welcome to Blogify"
- [ ] View all blog posts in card layout
- [ ] Test search functionality (type in search box)
- [ ] Test category filters (click different categories)
- [ ] Test pagination (if more than 9 posts)
- [ ] Click on a blog card to view single post

## 2. Registration
- [ ] Click "Register" in navbar
- [ ] Fill in:
  - Name: John Doe
  - Email: john@example.com
  - Password: 123456
- [ ] Click "Register" button
- [ ] See success toast notification
- [ ] Automatically redirected to Dashboard

## 3. Dashboard (Protected)
- [ ] See welcome message with your name
- [ ] View statistics cards:
  - Total Posts: 0
  - Comments Made: 0
  - Total Likes: 0
- [ ] See "Create New Post" button
- [ ] See "My Posts" section (empty initially)

## 4. Create Blog Post
- [ ] Click "Create New Post" button
- [ ] Fill in form:
  - Title: "My First Blog Post"
  - Category: Technology
  - Image URL: https://via.placeholder.com/800x400
  - Content: "This is my first blog post content..."
- [ ] Click "Publish Post" button
- [ ] See success toast
- [ ] Redirected to Dashboard
- [ ] See your new post in "My Posts" section

## 5. View Your Post
- [ ] Click "View" button on your post
- [ ] See full post with:
  - Category badge
  - Title
  - Author info (your name and avatar)
  - Publish date
  - Reading time
  - Featured image
  - Full content
  - Like button (0 likes)
  - Comments section

## 6. Like Feature
- [ ] Click the heart button (❤️)
- [ ] See like count increase to 1
- [ ] Button changes color (red)
- [ ] Click again to unlike
- [ ] Like count decreases to 0

## 7. Comments Feature
- [ ] Scroll to comments section
- [ ] See "Comments (0)"
- [ ] Type a comment: "Great post!"
- [ ] Click "Post Comment" button
- [ ] See success toast
- [ ] Comment appears immediately
- [ ] See your avatar and name
- [ ] See timestamp
- [ ] Comment count updates to (1)

## 8. Delete Comment
- [ ] See "Delete" button on your comment
- [ ] Click "Delete" button
- [ ] Comment is removed
- [ ] Comment count updates to (0)

## 9. Edit Post
- [ ] Go back to Dashboard
- [ ] Click "Edit" button on your post
- [ ] Update title: "My Updated Blog Post"
- [ ] Update content
- [ ] Click "Update Post" button
- [ ] See success toast
- [ ] Redirected to Dashboard
- [ ] See updated post title

## 10. Profile Management
- [ ] Click "Profile" in navbar
- [ ] See two cards:
  - Profile Information
  - Change Password
- [ ] Update name: "John Smith"
- [ ] Update avatar URL (optional)
- [ ] Click "Update Profile"
- [ ] See success toast
- [ ] Name updated in navbar

## 11. Change Password
- [ ] In Profile page, scroll to "Change Password"
- [ ] Fill in:
  - Current Password: 123456
  - New Password: newpass123
- [ ] Click "Change Password"
- [ ] See success toast

## 12. Search & Filter (Home Page)
- [ ] Go to Home page
- [ ] Type in search box: "Updated"
- [ ] See filtered results
- [ ] Clear search
- [ ] Click "Technology" category
- [ ] See only Technology posts
- [ ] Click "All" to see all posts

## 13. Dark Mode
- [ ] Click moon icon (🌙) in navbar
- [ ] See dark theme applied
- [ ] All pages should be dark
- [ ] Click sun icon (☀️) to switch back
- [ ] Theme preference is saved

## 14. Create Multiple Posts
- [ ] Create 2-3 more posts with different categories
- [ ] Use different images
- [ ] Test pagination (if you have 10+ posts)

## 15. Delete Post
- [ ] Go to Dashboard
- [ ] Click "Delete" on a post
- [ ] Confirm deletion in popup
- [ ] See success toast
- [ ] Post removed from list
- [ ] Stats updated

## 16. Logout
- [ ] Click "Logout" button in navbar
- [ ] Redirected to Home page
- [ ] Navbar shows "Login" and "Register"
- [ ] Try to access Dashboard directly
- [ ] Should redirect to Login page

## 17. Login
- [ ] Click "Login" in navbar
- [ ] Enter credentials:
  - Email: john@example.com
  - Password: newpass123 (or 123456 if you didn't change)
- [ ] Click "Login" button
- [ ] See success toast
- [ ] Redirected to Dashboard

## 18. Test as Guest (Logged Out)
- [ ] Logout if logged in
- [ ] Go to Home page
- [ ] Click on any post
- [ ] Try to like - see "Please login to like posts" toast
- [ ] Try to comment - see "Please login to comment" message
- [ ] Try to access `/dashboard` - redirected to login
- [ ] Try to access `/create` - redirected to login

## 19. Register Second User
- [ ] Logout
- [ ] Register new user:
  - Name: Jane Smith
  - Email: jane@example.com
  - Password: 123456
- [ ] Create a post as Jane
- [ ] View John's post
- [ ] Try to edit John's post - should not see edit button
- [ ] Add comment on John's post
- [ ] Like John's post

## 20. 404 Page
- [ ] Visit `http://localhost:3000/random-page`
- [ ] See 404 page with:
  - "404" heading
  - "Page Not Found" message
  - "Go Home" button
- [ ] Click "Go Home" button
- [ ] Redirected to Home page

## 21. Responsive Design
- [ ] Open browser DevTools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M)
- [ ] Test on different screen sizes:
  - Mobile (375px)
  - Tablet (768px)
  - Desktop (1200px)
- [ ] Check all pages are responsive
- [ ] Test navbar on mobile
- [ ] Test forms on mobile
- [ ] Test cards layout on mobile

## 22. Toast Notifications
Test all toast types:
- [ ] Success: Create post, update profile
- [ ] Error: Wrong password, empty fields
- [ ] Auto-dismiss after 3 seconds
- [ ] Can manually close with X button
- [ ] Multiple toasts stack properly

## 23. Loading States
- [ ] Refresh page and watch for loaders
- [ ] See spinner while fetching posts
- [ ] See "Loading..." on buttons during submit
- [ ] Buttons disabled during loading

## 24. Form Validations
Test validation messages:
- [ ] Register with empty fields
- [ ] Register with password < 6 characters
- [ ] Login with wrong credentials
- [ ] Create post with empty title
- [ ] Create post with empty content
- [ ] Post comment with empty text
- [ ] Change password with wrong current password

## 25. Edge Cases
- [ ] Create post with very long title
- [ ] Create post with very long content
- [ ] Add multiple comments quickly
- [ ] Like/unlike rapidly
- [ ] Search with special characters
- [ ] Test with no internet (should show errors)

## ✅ All Features Working!

If all tests pass, your Blogify platform is fully functional! 🎉

---

## Common Issues & Solutions

**Issue:** Can't login after changing password
**Solution:** Use the new password you set

**Issue:** Posts not showing
**Solution:** Make sure MongoDB is running

**Issue:** Toast not appearing
**Solution:** Check browser console for errors

**Issue:** Images not loading
**Solution:** Use valid image URLs (https://via.placeholder.com works)

**Issue:** Dark mode not persisting
**Solution:** Check localStorage in browser DevTools

---

**Happy Testing! 🚀**
