const express = require('express');
const router = express.Router();

const {login,signup} = require("../controller/auth");
const {auth,isStudent,isAdmin} = require('../middleware/authmiddle')

router.post('/signup',signup);
router.post('/login',login);
//protected route
router.get('/student',auth,isStudent,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to student dashboard"
    });
})

router.get('/admin',auth,isAdmin,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to admin dashboard"
    });
})
router.get('/test',auth,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"testing mode on"
    });
})
module.exports = router;