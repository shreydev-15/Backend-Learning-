const express = require('express');
const notesRoutes = require('./routes/notes.routes');
const app = express();

app.use(express.json());

app.use('/notes', notesRoutes);




module.exports = app;