const jwt=require('jsonwebtoken')
const User=require("../models/user")
// require('dotenv').config()
 const userAuth=async (req,res,next)=>{
try {
  //read the token from req cookies
const {token}=req.cookies;
if(!token){
return res.status(401).send("Please Login");
}
const decodedObj=await jwt.verify(token,process.env.JWT_SECRET);
//validate the token
const {_id}=decodedObj;
const user=await User.findById(_id);

if(!user){
  throw new error("User not found");
}
req.user=user;
next();
} catch (error) {
  res.status(401).send("ERROR: "+error.message);
}
}
module.exports={
userAuth
}
