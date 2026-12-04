const Note = require('../models/notes');

// GET all notes belonging to the logged-in user
const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.userId });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Cannot get notes' });
  }
};

// GET one note
const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Cannot get note' });
  }
};

// CREATE note
const createNote = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const note = await Note.create({
      title: title.trim(),
      userId: req.userId
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: 'Cannot create note' });
  }
};

// UPDATE note
const updateNote = async (req, res) => {
  try {
    const { title, done } = req.body;

    if (title === undefined && done === undefined) {
      return res.status(400).json({ message: 'Empty body' });
    }

    const changes = {};

    if (title !== undefined) changes.title = title;
    if (done !== undefined) changes.done = done;

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      changes,
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Cannot update note' });
  }
};

// DELETE note
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Cannot delete note' });
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};