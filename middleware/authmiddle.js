//authenticity - isStudent , isAdmin
const jwt =require('jsonwebtoken');
require('dotenv').config();


exports.auth = (req,res,next) =>{
    try{
        //extract jwt token for role information
        const token = req.cookies.token || req.header("Authorization").replace("Bearer ","");
        if(!token){
            return res.status(401).json({
                success:false,
                message:"no tokens found"
            });

        }

        //verify the token ----authentication --
        try{
            const decode =jwt.verify(token,process.env.JWT_SECRET_KEY);
            console.log(decode);
            req.user = decode;
            
        }catch(err){
            return res.status(401).json({
                success:false,
                message:"token is invalid"
            })
        }

        next();


    }catch(err){
        return res.status(500).json({
            success:false,
            message:"not authorized ....middleware me fas gya"
        })
    }
}

exports.isStudent =(req,res,next)=>{
    try{
        console.log(req.user);
    if(req.user.role !== "Student"){
        return res.status(401).json({
            success:false,
            message:"you are not a student"
        })
    }
    next();
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"not authorized ....middleware me fas gya"
        })
    }
    
}
exports.isAdmin = (req,res,next) =>{
    try{
    if(req.user.role !== "Admin"){
        return res.status(401).json({
            success:false,
            message:"you are not an admin"
        })
    }
    next();
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"not authorized ....middleware me fas gya"
        })
    }

}