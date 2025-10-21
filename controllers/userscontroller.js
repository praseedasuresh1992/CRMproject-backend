require('dotenv').config()
const bcrypt=require('bcryptjs')
var jwt=require('jsonwebtoken')
const user=require('../model/usersmodel')

exports.createuser=async (req,res)=>{
    try{
        const {Name,username,password,role}= req.body
const hashedpassword=await bcrypt.hash(password,10)
const newuser=new user({
   Name,username,password:hashedpassword,role
})
    await newuser.save()
    res.status(200).json({message:"user registered successfully",user:newuser})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}
exports.viewuser=async (req,res)=>{
      try{
           const finduser=await user.find()
           return res.status(200).json({message:"sucess",data:finduser})
       }
       catch(err){
           return res.status(500).json({message:`server error ${err.message}`})
       }
}


exports.loginUser=async (req,res)=>{
    try{
        const {username,password}=req.body
        const currentuser= await user.findOne({username})
        if(!currentuser)
        {return res.status(400).json({message:'user Not Found'})}
        const ismatch=await bcrypt.compare(password,currentuser.password)
        if(!ismatch)
        {return res.status(400).json({message:"Invalid Password"})}
        const token=jwt.sign({
            id:user._id,username:currentuser.username,role:currentuser.role},process.env.secretekey)
            console.log("...........",token)
            return res.status(200).json({message:"Login successful",token})

    } catch(err){
        res.status(500).json({message:err.message})
    }
}