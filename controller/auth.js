const bcrypt = require('bcrypt');
const User = require('../model/UserModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();
exports.signup=async(req,res)=>{
    try{
        const {name,email,password,role} = req.body;
        //check if user already exist
        const existingUser = await User.findOne({email})

        if(existingUser){
            res.status(400).json({
                success:false,
                message:"User already exist"
            });
        }
        //secure password
        let hashedPassword;
        try{
            hashedPassword = await bcrypt.hash(password,10)
        }
        catch(err){
            res.status(500).json({
                success:false,
                message:"error in hashing"
            })
        }

        //create entry for data of user in database
        const user =await User.create({
            name,email,password:hashedPassword,role
        })

        return res.status(200).json({
            success:true,
            message:"user data added in db"

        })

    }catch(err){
        console.error(err);
        return res.status(500).json({
            success:false,
            message:"user is not signed up"
        })
    }
}
exports.login = async(req,res)=>{
    try{
        const{email,password} =req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"fill both email password"
            });
        }
        //cehck for the registered
        let user = await User.findOne({email});
        if(!user){
            return res.status(401).json({
                success:false,
                message:"user does not exist"
            })
        }

        const payload ={
            email:user.email,
            id:user._id,
            role:user.role,
        };
        //verify password and generate a jwt token
        if(await bcrypt.compare(password,user.password)){
            //login krwana hai
            let token =jwt.sign(payload,process.env.JWT_SECRET_KEY,
                {
                    expiresIn:"2h"
                }
            );
            user =user.toObject();
            user.token =token;
            user.password =undefined;
            const options = {
                expires:new Date(Date.now() +3 *24*60*60*1000),
                httpOnly:true
            }
            res.cookie('token',token,options).status(200).json({
                success:true,
                user,
                token,
                message:"user logged in successfully"
            })
              
        }else{
            res.status(403).json({
                success:false,
                message:"password incorrect"
            })
        }
    }
    catch(err){
        console.error(err);
        return res.status(500).json({
            success:false,
            message:"login failed"
        })
    }
}