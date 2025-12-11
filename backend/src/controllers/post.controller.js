import Post from "../models/Post.js";

// Create a post (image/video/text). Assumes media is already uploaded and mediaUrl provided.
export const createPost = async (req, res) => {
  try {
    const { text, mediaUrl, mediaType, isReel } = req.body;
    const authorId = req.user._id;

    const post = await Post.create({ authorId, text, mediaUrl, mediaType, isReel });
    res.status(201).json(post);
  } catch (error) {
    console.error("createPost error:", error);
    res.status(500).json({ message: "Failed to create post" });
  }
};

// Get feed posts (paginated, newest first)
export const getFeed = async (req, res) => {
  try {
    const page = parseInt(req.query.page || "1");
    const limit = parseInt(req.query.limit || "10");
    const skip = (page - 1) * limit;

    const posts = await Post.find({ isReel: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("authorId", "fullName profilePic");

    res.json(posts);
  } catch (error) {
    console.error("getFeed error:", error);
    res.status(500).json({ message: "Failed to fetch feed" });
  }
};

// Get reels (paginated)
export const getReels = async (req, res) => {
  try {
    const page = parseInt(req.query.page || "1");
    const limit = parseInt(req.query.limit || "10");
    const skip = (page - 1) * limit;

    const reels = await Post.find({ isReel: true })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("authorId", "fullName profilePic");

    res.json(reels);
  } catch (error) {
    console.error("getReels error:", error);
    res.status(500).json({ message: "Failed to fetch reels" });
  }
};

export const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const hasLiked = post.likes.includes(userId);
    if (hasLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ likesCount: post.likes.length, liked: !hasLiked });
  } catch (error) {
    console.error("likePost error:", error);
    res.status(500).json({ message: "Failed to toggle like" });
  }
};

export const addComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;
    const { text } = req.body;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ userId, text });
    await post.save();

    res.status(201).json(post.comments[post.comments.length - 1]);
  } catch (error) {
    console.error("addComment error:", error);
    res.status(500).json({ message: "Failed to add comment" });
  }
};
