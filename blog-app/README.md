# ✦ Inkwell — Blog Application

A beautiful, editorial-style blog app built with **Node.js**, **Express.js**, and **EJS**.

## Features
- ✍️ Create posts with title, author, and content
- 📖 Browse all posts on the home page
- 👁️ Read individual posts on a dedicated page
- ✏️ Edit any post in-place
- 🗑️ Delete posts
- 📱 Fully responsive (mobile-first)
- ⏱️ Live word count & read time estimate while writing

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. (Optional) Development mode with auto-restart
npm run dev
```

Then open **http://localhost:3000** in your browser.

## Project Structure

```
blog-app/
├── index.js              # Express server & routes
├── package.json
├── public/
│   ├── css/style.css     # All styles
│   └── js/main.js        # Client-side JS (word count)
└── views/
    ├── index.ejs         # Home / posts list
    ├── post.ejs          # Single post view
    ├── new.ejs           # New post form
    ├── edit.ejs          # Edit post form
    └── partials/
        ├── header.ejs    # Shared header
        └── footer.ejs    # Shared footer
```

## Routes

| Method | Path               | Description        |
|--------|--------------------|--------------------|
| GET    | `/`                | Home – all posts   |
| GET    | `/posts/new`       | New post form      |
| POST   | `/posts`           | Create post        |
| GET    | `/posts/:id`       | View single post   |
| GET    | `/posts/:id/edit`  | Edit post form     |
| POST   | `/posts/:id/edit`  | Update post        |
| POST   | `/posts/:id/delete`| Delete post        |

> **Note:** Posts are stored in memory and will reset when the server restarts. No database is used in this version.
