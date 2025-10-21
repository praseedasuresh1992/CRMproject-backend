const mongoose=require('mongoose')

const customerSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String},
    phone:{type:Number,required:true},
    status:{type:String,required:true}
})

module.exports=mongoose.model('customers',customerSchema)