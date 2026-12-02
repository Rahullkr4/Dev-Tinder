const mongoose = require('mongoose');
const validator=require("validator");
const bcrypt=require("bcrypt");
const jwt=require('jsonwebtoken');
//schema is here underlying
const userSchema=new mongoose.Schema(
   
    {
    firstName:{
        type:String,
        required:true,
        // index:true,
        minLength:3,
        maxLength:30,
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String,
           required:true,
           unique:true,
           lowercase:true,
              trim:true,
              validate(value){
if(!validator.isEmail(value)){
   throw new Error("Email is invalid "+ value);
}
              }
    },
    password:{
        type:String,
           required:true,
    },
    age:{
        type:Number,
        min:18,
        max:49,
    },
    gender:{
        type:String,
        validate(value){
if(!["male","female","others"].includes(value)){
throw new Error("Gender is not a valid oen");
}

        },
    },
    photoUrl:{
        type:String,
        default:"https://www.freepik.com/free-photo/portrait-smiling-blonde-woman_5701128.htm#fromView=keyword&page=1&position=8&uuid=6b26eb57-5f85-410f-a601-be7a62fcb531&query=User+profile",
           validate(value){
if(!validator.isURL(value)){
   throw new Error("Url is invalid "+ value);
}
              }
    },
    about:{
        type:String,
        default:"This is default description about user."
    },
    skills:{
        type:[String],
    }
},{
    timestamps:true,
}
)
userSchema.index({firstName:1 });
userSchema.index({gender:1 });


userSchema.methods.getJWT=async function(){
    const user=this;
  const token=await  jwt.sign({_id:user._id},"DEV@Tinder$790",{expiresIn:"7d"});
  return token;
}
userSchema.methods.validatePassword=async function(passwordInputByUser){
    const user=this;
    const passwordHash=this.password
    const isPasswordValid=await bcrypt.compare(passwordInputByUser,passwordHash);
    return isPasswordValid;
}

module.exports=mongoose.model("User",userSchema);
