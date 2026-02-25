// routes/postRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const postController = require("../controllers/postController");

router.post("/", auth, postController.createPost);
router.get("/", auth, postController.getAllPosts);
router.get("/:id", auth, postController.getPostById);
router.put("/:id", auth, postController.updatePost);
router.delete("/:id", auth, postController.deletePost);



module.exports = router;
