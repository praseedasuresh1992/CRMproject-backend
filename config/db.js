const mongoose=require('mongoose')

require('dotenv').config()
const mongoURI=process.env.mongoDBURI

const connectdb=async()=>{
    try{
        const connect=await mongoose.connect(mongoURI)
        console.log(`connection successful in ${connect.connection.name}`)
    }
    catch(err){
        console.log(`connection err ${err.message}`)
    }
}
module.exports=connectdb
