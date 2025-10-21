const express=require('express')
const router=express.Router()
const customercontroller=require('../controllers/customercontroller')
 

router.post("/addcustomer",customercontroller.createcustomer)
router.get("/getcustomer",customercontroller.getcustomer)
router.put("/updatecustomer/:id",customercontroller.updatecustomer)
router.delete("/deletecustomer/:id",customercontroller.deletecustomer)


module.exports=router