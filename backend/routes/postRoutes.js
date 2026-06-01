const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  getPost,
  deletePost
} = require("../controllers/postController");

router.post("/", protect, createPost);
router.get("/", getPosts);
router.get("/:id", getPost);
router.delete("/:id", protect, deletePost);

module.exports = router;