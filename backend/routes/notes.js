const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// CREATE NOTE
router.post('/', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const newNote = new Note({
      title,
      description,
      status: status || "pending"
    });

    await newNote.save();
    res.status(201).json(newNote);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL NOTES
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE NOTE
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, description, status },
      { new: true }
    );

    res.json(updatedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE NOTE
router.delete('/:id', async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SEARCH ROUTE — MUST BE LAST!
router.get('/search/:title', async (req, res) => {
  try {
    const regex = new RegExp(req.params.title, 'i');
    const notes = await Note.find({ title: regex });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
