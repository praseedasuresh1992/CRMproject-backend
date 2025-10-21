const express=require('express')
const router=express.Router()

const casecontroller=require('../controllers/casecontroller')
const auth=require('../middleware/auth')

router.post("/createcase",auth.authuser,auth.authorizeRoles('admin','staff'),casecontroller.createCase)
router.get("/getcase",auth.authuser,auth.authorizeRoles('admin','staff',"customer"),casecontroller.getCases)
router.put("/updateCase/:id",auth.authuser,auth.authorizeRoles('admin','staff'),casecontroller.updateCase)
router.delete("/deleteCase/:id",auth.authuser,auth.authorizeRoles('admin'),casecontroller.deleteCase)
module.exports=router