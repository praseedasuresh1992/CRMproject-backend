const mongoose=require('mongoose')

const userschema=new mongoose.Schema({

    Name:{type:String},
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true,unique:true},
    role:{type:String,enum:['admin','customer','staff'],required:true}

})

const user=mongoose.model('user',userschema)

module.exports=user