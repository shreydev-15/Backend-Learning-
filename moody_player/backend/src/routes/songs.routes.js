const express = require('express')
const multer = require('multer')
const uploadFile = require('../service/storage.service')
const router = express.Router()
const songmodel = require("../models/songs.models")

const upload = multer({storage: multer.memoryStorage()}) //So that form-data can read this

router.post('/songs', upload.single("song"),async (req, res)=>{ // array for multiplr files instead of single

    console.log(req.body);
    console.log(req.file) //buffer is the actual data
    const filedata = await uploadFile(req.file)
    console.log(filedata)

    const song = await songmodel.create({
        title: req.body.title,
        artist: req.body.artist,
        audio: filedata.url,
        mood: req.body.mood
    })

res.status(201).json({
    message: "Song created successfully",
    song: song
})
})

router.get('/songs', async(req, res)=>{
    const {mood} = req.query;
    const songs = await songmodel.find({
        mood: mood
    })
    res.json(200).json({
        message: "Songs fetched succussfully",
        songs
    })
})

//Imagekit is a cloud storage provider that we used 


module.exports = router