const express = require("express");
const userModel = require("../models/user.models");
const router = express.Router();
const jwt = require("jsonwebtoken");



router.post("/register", async (req, res) => {
    const {username, password} = req.body;

    const user = await userModel.create({username, password});

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user,
    });
    
});

router.post("/login", async (req, res) => {
    const {username, password} = req.body;
    const isUserExist = await userModel.findOne({
        username: username
    });
    if(!isUserExist){
        return res.status(404).json({
            message: "Username not found"
        });
    }
    res.status(200).json({
        message: "User logged in successfully",
    });

    const correctPass = password === isUserExist.password;
    if(!correctPass){
        return res.status(401).json({
            message: "Invalid password"
        });
    }

    res.status(200).json({
        message: "User logged in successfully",
    });
});

router.get('/user', async (req, res) => {
    const {token} = req.cookies;

    if(!token){
        return res.status(401).json({
            message: "Token not found unautharized access"
        });
    }

    try{
        const decoded =  jwt.verify(token, process.env.JWT_SECRET)

    const user = await userModel.findOne({
        _id: decoded.id
    }).select("-password -__v");

    res.status(200).json({
        message: "User data fetched successfully",
        user
    });

    }catch{
        return res.status(401).json({
            message: "Invalid token"
        });
    }
})



module.exports = router;