const express=require('express');
const authController=require('../Controllers/auth.controller')

const router=express.Router()


router.post("/register",authController.userRegisterController)

router.post("/login",authController.userLoginController)






module.exports=router;