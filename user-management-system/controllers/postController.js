const db = require("../config/db");

exports.createPost = (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const sql = "INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)";

  db.query(sql, [userId, title, content], (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to create post" });
    }
    res.status(201).json({ message: "Post created successfully" });
  });
};

exports.getAllPosts = (req, res) => {
  // ✅ include user_id so frontend knows which posts belong to logged-in user
  const sql = `
    SELECT posts.id, posts.user_id, posts.title, posts.content, posts.created_at, users.username
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch posts" });
    res.json(results);
  });
};

exports.getPostById = (req, res) => {
  const postId = req.params.id;

  const sql = `
    SELECT posts.id, posts.user_id, posts.title, posts.content, posts.created_at, users.username
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ?
  `;

  db.query(sql, [postId], (err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch post" });
    if (results.length === 0) return res.status(404).json({ message: "Post not found" });

    res.json(results[0]);
  });
};

exports.updatePost = (req, res) => {
  const postId = req.params.id;
  const { title, content } = req.body;
  const userId = req.user.id;

  const checkSql = "SELECT * FROM posts WHERE id = ? AND user_id = ?";
  db.query(checkSql, [postId, userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    if (results.length === 0) return res.status(403).json({ message: "You cannot update this post" });

    const updateSql = "UPDATE posts SET title = ?, content = ? WHERE id = ?";
    db.query(updateSql, [title, content, postId], (err) => {
      if (err) return res.status(500).json({ message: "Failed to update post" });
      res.json({ message: "Post updated successfully" });
    });
  });
};

exports.deletePost = (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const checkSql = "SELECT * FROM posts WHERE id = ? AND user_id = ?";
  db.query(checkSql, [postId, userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    if (results.length === 0) return res.status(403).json({ message: "You cannot delete this post" });

    const deleteSql = "DELETE FROM posts WHERE id = ?";
    db.query(deleteSql, [postId], (err) => {
      if (err) return res.status(500).json({ message: "Failed to delete post" });
      res.json({ message: "Post deleted successfully" });
    });
  });
};


