const express = require('express');
const indexRoutes = require('./routes/index.routes');
const app  = express(); 

//middlewares
app.use((req, res, next) => {
    console.log("This middleware is between the request and response");
    next(); //Request aage nhi jaa payegi
})

app.use('/', indexRoutes);



module.exports = app;