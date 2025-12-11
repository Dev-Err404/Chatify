import express from "express";
import {
  createPost,
  getFeed,
  getReels,
  likePost,
  addComment,
} from "../controllers/post.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, createPost);
router.get("/", getFeed);
router.get("/reels", getReels);
router.post("/:id/like", protectRoute, likePost);
router.post("/:id/comment", protectRoute, addComment);

export default router;
