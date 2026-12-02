const express=require("express");

const authRouter=express.Router();

const bcrypt=require("bcrypt");
const User=require("../models/user");
const {validateSignUpData}  = require("../utils/validation");


authRouter.post("/signup",async(req,res)=>{

// console.log(req.body);
//validation of the data 
 try {
validateSignUpData(req);
//encryption of password
const {firstName , lastName, emailId , password}=req.body;

const passwordHash=await bcrypt.hash(password,10);
   console.log(passwordHash);
   
 const user=new User({
  firstName,
  lastName,
  emailId,
  password:passwordHash,
 });

  const savedUser=  await user.save();
  const token=await savedUser.getJWT();
// console.log(token);

//add token to ckkoie and send response back to user .
res.cookie("token",token,{
  expires:new Date(Date.now()+8*3600000),
})
res.json({message:"User Added successfully",
  data:savedUser
});

 } catch (error) {
    res.status(400).send("ERROR: "+error.message);
 }

})
//creating a new instance of user model
//login api
authRouter.post("/login",async(req,res)=>{
   
     try {

 const {emailId,password}=req.body;

const user=await User.findOne({emailId:emailId});
if(!user){
  throw new Error("Invalid Credentials");
}


const isPasswordValid=await user.validatePassword(password);
if(isPasswordValid){
//crate JWT token
const token=await user.getJWT();
// console.log(token);

//add token to ckkoie and send response back to user .
res.cookie("token",token,{
  expires:new Date(Date.now()+8*3600000),
})


    res.send(user);
}
else{
  throw new Error("Invalid Credentials");
}
 } catch (error) {
    res.status(400).send("ERROR: "+error.message);
 }
});

authRouter.post("/logout",async(req,res)=>{
res.cookie("token",null,{
    expires:new Date(Date.now())
})
res.send("Logged out successfully");
})
module.exports=authRouter;
