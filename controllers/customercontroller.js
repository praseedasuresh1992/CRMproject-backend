const customermodel=require('../model/customermodel')

exports.createcustomer=async(req,res)=>{
const {name,email,phone,status}=req.body
try{
    const newcustomer=new customermodel({name,email,phone,status})
     await newcustomer.save()
    return res.status(200).json({message:"new Customer successfully added" ,data:newcustomer})
}
catch(err){
   return  res.status(404).json({message:`Customer not added ,${err.message}`})
}
}





exports.getcustomer=async(req,res)=>{
    try{
        const customer=await customermodel.find()
        return res.status(200).json({message:"sucess",data:customer})
    }
    catch(err){
        return res.status(500).json({message:`server error ${err.message}`})
    }
}

exports.updatecustomer=async(req,res)=>{
    try{
    const {id}=req.params
    
    const {name,email,phone,status}=req.body
        const updatedcustomer=await customermodel.findByIdAndUpdate(id,{name,email,phone,status},{ new: true, runValidators: true })
    if(!updatedcustomer)
            return res.status(404).json({message:"customer not found"})
        return res.status(200).json({message:"successfully Updated",data:updatedcustomer})
}
    catch(err){
        return res.status(500).json({message:`server error ${err.message}`})
    }
}


exports.deletecustomer=async(req,res)=>{
    try{
    const {id}=req.params
    console.log(id)
        const deletedcustomer=await customermodel.findByIdAndDelete(id)
    
    if(!deletedcustomer)
            return res.status(404).json({message:"not found"})
    return res.status(200).json({message:"success",data:deletedcustomer})

}
    catch(err){
        return res.status(500).json({message:`server error ${err.message}`})
    }
}

