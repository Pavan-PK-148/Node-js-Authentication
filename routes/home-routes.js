const express = require('express');
const router = express.Router();
const authmiddleware = require('../middleware/auth-middleware');
route.get('/welcome', authmiddleware, (req, res)=>{
    const {username, userId, role} = req.userInfo;

    res.json({
        message : "Welcome to the home page",
        user: {
            _id : userId,
            username,
            role
        }
    })
});

module.exports = router;