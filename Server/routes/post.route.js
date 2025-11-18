const express = require('express');
const route = express.Router();
const { Post, User } = require('../models');

route.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [{ model: User, as: 'user' }]
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mendapatkan data post' });
  }
});

route.get('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [{ model: User, as: 'user' }]
    });
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ error: 'Post tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Gagal mendapatkan data post' });
  }
});

route.post('/', async (req, res) => {
  try {
    const newPost = await Post.create(req.body);
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

route.put('/:id', async (req, res) => {
  try {
    const [updated] = await Post.update(req.body, {
      where: { id: req.params.id },
    });

    if (updated) {
      const post = await Post.findByPk(req.params.id);
      res.json(post);
    } else {
      res.status(404).json({ message: 'Post tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

route.delete('/:id', async (req, res) => {
  try {
    const deleted = await Post.destroy({
      where: { id: req.params.id },
    });
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Post tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus data post' });
  }
});

module.exports = route;