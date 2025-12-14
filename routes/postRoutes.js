const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// GET all posts
router.get("/getPosts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ADD a new post
router.post("/addPosts", async (req, res) => {
    try {
        const { title, content } = req.body;
        const newPost = new Post({ title, content });
        await newPost.save();
        res.json({ message: "Post added successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE a post
router.patch("/post/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const updatedPost = await Post.findByIdAndUpdate(
            id,
            { title, content },
            { new: true }
        );
        if (!updatedPost) return res.status(404).json({ message: "Post not found" });
        res.json({ message: "Post updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a post
router.delete("/delPosts", async (req, res) => {
    try {
        const { id } = req.body;
        if(!id) return res.status(400).json({ message: "Post ID required" });

        const deletedPost = await Post.findByIdAndDelete(id);
        if(!deletedPost) return res.status(404).json({ message: "Post not found" });

        res.json({ message: "Post deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
