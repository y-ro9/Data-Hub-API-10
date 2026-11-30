const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
require('../models/User'); 

// POST /posts — Create
router.post('/', async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /posts — All posts with author hydrated
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('authorId', 'name email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /posts/top/recent — Top 3 most recent posts
router.get('/top/recent', async (req, res) => {
  try {
    const posts = await Post.aggregate([
      { $sort: { createdAt: -1 } },
      { $limit: 3 }
    ]);
    const populated = await Post.populate(posts, {
      path: 'authorId',
      select: 'name email'
    });
    res.json(populated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /posts/:id — Single post with author
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('authorId', 'name email');
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /posts/:id
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json({ message: 'Post deleted', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /posts/top/recent — Top 3 most recent posts
router.get('/top/recent', async (req, res) => {
  try {
    const posts = await Post.aggregate([
      { $sort: { createdAt: -1 } },
      { $limit: 3 }
    ]);

    // Aggregate ke baad populate manually karna padta hai
    const populated = await Post.populate(posts, {
      path: 'authorId',
      select: 'name email'
    });

    res.json(populated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
