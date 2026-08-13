const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: String,
}, { timestamps: true });

const notesModel = mongoose.model('notes', noteSchema);
module.exports = notesModel;