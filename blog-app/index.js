import express from "express";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory post store
let posts = [
  {
    id: uuidv4(),
    title: "Welcome to Inkwell",
    excerpt: "Your thoughts deserve a beautiful home.",
    content:
      "This is your personal writing space. Create posts, share ideas, and let your words breathe. Start by clicking 'New Post' above — every great story begins with a single line.",
    author: "The Inkwell Team",
    date: new Date().toISOString(),
    readTime: 1,
  },
];

// Middleware
app.set("view engine", "ejs");
app.set("views", join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, "public")));

// Helper: estimate read time
function calcReadTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// Helper: format date
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ── Routes ──────────────────────────────────────────────

// HOME — list all posts
app.get("/", (req, res) => {
  res.render("index", { posts, formatDate });
});

// NEW POST form
app.get("/posts/new", (req, res) => {
  res.render("new");
});

// CREATE post
app.post("/posts", (req, res) => {
  const { title, author, content } = req.body;
  if (!title?.trim() || !content?.trim()) {
    return res.redirect("/posts/new");
  }
  const post = {
    id: uuidv4(),
    title: title.trim(),
    author: author?.trim() || "Anonymous",
    content: content.trim(),
    excerpt: content.trim().slice(0, 160) + (content.length > 160 ? "…" : ""),
    date: new Date().toISOString(),
    readTime: calcReadTime(content),
  };
  posts.unshift(post);
  res.redirect("/");
});

// VIEW single post
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("post", { post, formatDate });
});

// EDIT form
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.redirect("/");
  res.render("edit", { post });
});

// UPDATE post
app.post("/posts/:id/edit", (req, res) => {
  const idx = posts.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.redirect("/");
  const { title, author, content } = req.body;
  posts[idx] = {
    ...posts[idx],
    title: title?.trim() || posts[idx].title,
    author: author?.trim() || posts[idx].author,
    content: content?.trim() || posts[idx].content,
    excerpt:
      (content?.trim() || posts[idx].content).slice(0, 160) +
      ((content?.length || 0) > 160 ? "…" : ""),
    readTime: calcReadTime(content || posts[idx].content),
  };
  res.redirect(`/posts/${posts[idx].id}`);
});

// DELETE post
app.post("/posts/:id/delete", (req, res) => {
  posts = posts.filter((p) => p.id !== req.params.id);
  res.redirect("/");
});

// ── Start ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✦ Inkwell running at http://localhost:${PORT}`);
});
