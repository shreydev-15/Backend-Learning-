const express = require('express');
const router = express.Router();

//middlewares
router.use((req, res, next) => {
    console.log("This middleware is between the router and API" );
    next();
});

router.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the Cohort'
    })
})