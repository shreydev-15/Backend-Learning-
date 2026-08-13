const NotesModel = require('../models/notes.models');

//Create a new note
const createnotes = async (req, res) => {
    try{
        const { title, content, author } = req.body;
    if(!title || !content || !author) {
        return res.status(400).json({ message: 'Title, content, and author all are required' });
    }
    const note = await NotesModel.create({ title, content, author });
    res.status(201).json({
        message: 'Note created successfully',
        note
    });
    }catch(error) {
        res.status(500).json({ message: 'Error creating note', error: error.message });
    }
}

//Get all notes
const getAllNotes = async (req, res)=>{
    try{
        const notes = await NotesModel.find();
        res.status(200).json({
            message: 'Notes fetched successfully',
            notes
        });
    }catch(error) {
        res.status(500).json({ message: 'Error fetching notes', error: error.message });    
    }
}

//Get a note by ID
const getNoteById = async (req, res) => {
    try{
        const note = await NotesModel.findById(req.params.id);
    if(!note){
        return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json({
        message: 'Note fetched successfully',
        note
    });
    }catch(error) {
        res.status(500).json({ message: 'Error fetching note', error: error.message });
    }
}

//update a note by ID
const updateNoteById = async (req, res) => {
    try{
        const noteID = await NotesModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    if(!noteID){
        return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json({
        message: 'Note updated successfully',
        note: noteID
    });
    }catch(error) {
        res.status(500).json({ message: 'Error updating note', error: error.message });
    }
}

//delete a note by ID
const deleteNoteById = async (req, res) => {
    try{
        const noteID = await NotesModel.findByIdAndDelete(req.params.id);
    if(!noteID){
        return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json({
        message: 'Note deleted successfully',
        note: noteID
    });
    }catch(error) {
        res.status(500).json({ message: 'Error deleting note', error: error.message });
    }
}

module.exports = {
    createnotes,
    getAllNotes,
    getNoteById,
    updateNoteById,
    deleteNoteById
}
