const jwt=require('jsonwebtoken')
require('dotenv').config();

exports.authuser=(req,res,next)=>{
    const token=req.cookies?.token || req.headers.authorization?.split(' ')[1]
    console.log("token in auth",token)

    if(!token){
        return res.status(400).json({message:"Must login first!"})
    }
    try{
        const verified=jwt.verify(token,process.env.secretekey)
        req.user=verified
        console.log("this is user",req.user)
        next()
    }catch(err){
        res.status(500).json({message:err.message})
    }


}

exports.authorizeRoles=(...roles)=>{
    console.log("roles",roles)
    return (req,res,next)=>{
        if(!req.user){
            return res.status(401).json({message:"please log in"})
        }
        if(!roles.includes(req.user.role)){
            return res.status(400).json({message:"access denied"})
        }      
        next()  
    }
}