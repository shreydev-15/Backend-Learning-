const express = require('express');
const router = express.Router();

const {
    createnotes,
    getAllNotes,
    getNoteById,
    updateNoteById,
    deleteNoteById
} = require('../controllers/notes.controller');

router.post('/', createnotes);
router.get('/', getAllNotes);
router.get('/:id', getNoteById);
router.put('/:id', updateNoteById);
router.delete('/:id', deleteNoteById);


module.exports = router;