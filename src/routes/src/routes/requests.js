const express=require("express");
const {userAuth}=require("../middlewares/auth")
const requestRouter=express.Router();
const ConnectionRequest=require("../models/connectionRequest");
const User=require("../models/user");



requestRouter.post("/request/send/:status/:toUserId",userAuth ,async(req,res)=>{
try {
const fromUserId=req.user._id;
const toUserId=req.params.toUserId;
const status=req.params.status;

const allowedStatus=["ignored","interested"];
if(!allowedStatus.includes(status)){
  
  return res.status(400).json({message:`${status} is not allowed`
    // ,
    //  message:`Please try again`
  },
   
  );
}

// if(fromUserId==toUserId){
//   return res.status(400).json({message:`You cannot send request to yourself`
// }
//   )
// }


const toUser=await User.findById(toUserId);
if(!toUser){
  return res.status(404).json({message:`User not found`
}
  )
}


//check if there is an existing connection request
const existingConnectionRequest=await ConnectionRequest.findOne({
$or:[
{  fromUserId,
toUserId,},
{  fromUserId:toUserId,
toUserId:fromUserId,}
],
})
 
if(existingConnectionRequest){
  return res.status(400).json({message:`Connection request already exists`
}
  )

}
const connectionRequest=new ConnectionRequest({
fromUserId,toUserId,status
})

const data = await connectionRequest.save();
res.json({
    message:`${req.user.firstName} is ${status} to connect with ${toUser.firstName}`,
    data:data,
});

//   res.send(user.firstName+" sent the connection request");
} catch (error) {
  res.status(400).send("ERROR:  "+error.message);
}
});

requestRouter.post("/request/review/:status/:requestId",userAuth ,async(req,res)=>{

  try {
      const loggedInUserId=req.user;
      const {status,requestId}=req.params;
      const allowedStatus=["accepted","rejected"];
      if(!allowedStatus.includes(status)){
        return res.status(400).json({message:`${status} is not allowed`})
      }

const connectionRequest=await ConnectionRequest.findOne({
  _id:requestId,
  toUserId:loggedInUserId._id,
  status:"interested"
})
if(!connectionRequest){
  return res.status(404).json({message:`Connection request not found`});
}

connectionRequest.status=status;

const data=await connectionRequest.save();
res.json({
  message:`Connection request ${status} successfully `,
  data:data,
})

//aditya->elon
//loggedInUserId=elon =touserId
//status shoul interested
//request id shoul be valid 





  } catch (error) {
    res.status(400).send("ERROR:  "+error.message);
  }
})

module.exports=requestRouter;
