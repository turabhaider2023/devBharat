import express from "express";
import {ConnectionRequestsModel} from "../models/connectionRequestModel.js";
import { userAuth } from "../middlewares/authMiddleware.js";
import { User } from "../models/userModel.js";


export const requestRouter = express.Router()

requestRouter.post("/request/send/:status/:toUserId",
    userAuth,
    async(req,res)=>{
    try {
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        const allowedStatus = ["intrested","ignored"]
        if(!allowedStatus.includes(status)){
            return res.status(400).json({message:"invalid status type "+status})
        }

        if(toUserId.toString()===fromUserId.toString()){
            return res.status(400).send("can not send request to your self")
        }

        const toUser = await User.findById(toUserId);

        if(!toUser){
            return res.status(404).send("user in not present in our database")
        }

        // check if there is existing connection request

        const ExistingRequest = await ConnectionRequestsModel.findOne({
            $or:[
                {fromUserId:fromUserId,toUserId:toUserId},
                {fromUserId:toUserId,toUserId:fromUserId}
            ]
        })

        if(ExistingRequest){
            return res.status(400).send("request alredy exist")
        }

        const connectionRequest = new ConnectionRequestsModel({
            fromUserId,
            toUserId,
            status,
        })

        const data = await connectionRequest.save()

        res.json({message:
            req.user.firstName +  status + "  in "+ toUser.firstName, 
            data,})

        
    } catch (error) {
        res.status(400).send("ERROR:"+error.message)
        
    }
})

requestRouter.post("/request/review/:status/:requestId",
    userAuth,
   async(req,res)=>{
    try {
        const loggedInUser = req.user;
        const {status,requestId} = req.params

         const allowedStatus = ["accepted","rejected"]

         if(!allowedStatus.includes(status)){
            return res.status(400).send("status is not valid")
         }

        const connectionRequest=await ConnectionRequestsModel.findOne({
            _id:requestId,
            toUserId:loggedInUser._id,
            status:"intrested"


        })
       
        if(!connectionRequest){
            return res
            .status(404)
            .json({message:"connection request not found"})
        }

        // loggedInUserId == toUserId
        //status = intrested 
        // requestId should be valid that is request should be present in our database

        connectionRequest.status = status;
        const data= await connectionRequest.save()

        res.json({message:"connection request "+status, data})
        
    } catch (error) {

        res.status(400).send("ERROR:"+error.message)
        
    }
   })

