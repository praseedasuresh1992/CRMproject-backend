const express=require('express')
const router=express.Router()
 
const usercontroller=require('../controllers/userscontroller')

router.post('/registeruser',usercontroller.createuser)
router.get('/viewusers',usercontroller.viewuser)
router.post('/loginuser',usercontroller.loginUser)

module.exports=router