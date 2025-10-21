 const express=require('express')
 const app=express()
 require('dotenv').config()
 const connectdb=require("./config/db")
const customerroutes=require('./router/customerrouter')
const usersroutes=require('./router/userroutes')
const caseroutes=require('./router/caseroutes')

connectdb()
 app.use(express.json())
app.get('/',(req,res)=>{
    res.json("Welcome")
})
app.use('/api',customerroutes)
app.use('/api',usersroutes)
app.use('/api',caseroutes)



 app.listen(process.env.PORT,()=>{console.log(`Running at Localhost:${process.env.PORT}`)})