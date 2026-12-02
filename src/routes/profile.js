const express=require("express");
const {userAuth}=require("../middlewares/auth")
const profileRouter=express.Router();
const User=require("../models/user");
const {validateEditProfileData}=require("../utils/validation")
//get profile api
profileRouter.get("/profile/view",userAuth,async (req,res)=>{
 try {

  const user=req.user;
  if(!user){
    res.status(400).send("user not found");
  }
  
  res.send(user)
 } catch (error) {
    res.status(400).send("ERROR: "+error.message  );
 }
});

profileRouter.patch("/profile/edit",userAuth,async(req,res)=>{
    try {
         if(!validateEditProfileData(req)){
          throw new Error("Invalid Edit Request");
         } 
       const loggedInUser=req.user;

Object.keys(req.body).forEach(field=>{
  loggedInUser[field]=req.body[field];
}   )
await loggedInUser.save();
res.json({message:`${loggedInUser.firstName}, Profile updated successfully`,
    data: loggedInUser,
}
);
    }
  catch (error) {
        res.status(400).send("ERROR: "+error.message);
    }
});

module.exports=profileRouter;
