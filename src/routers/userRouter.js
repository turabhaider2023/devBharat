import express from "express";
import { userAuth } from "../middlewares/authMiddleware.js";
import { ConnectionRequestsModel } from "../models/connectionRequestModel.js";
import {User} from "../models/userModel.js";

export const userRouter = express.Router();

// get all the pending connection request for loggedInUser
userRouter.get("/user/requests/received",
    userAuth,
    async(req,res)=>{
        try {

            const loggedInUser = req.user;

            const connectionRequests = await ConnectionRequestsModel.find({
                toUserId:loggedInUser._id,
                status:"intrested"
            }).populate("fromUserId",["firstName","lastName"])

            if(connectionRequests.length ==0){
                return res.status(404).json({message:"no connection request is found"})
            }

            res.json({message:"the connection requests are there",data:connectionRequests})

            
        } catch (error) {
            res.status(400).json({message:"ERROR:"+error.message})
            
        }

})

userRouter.get("/user/connections",
    userAuth,
    async(req,res)=>{
        try {
            const loggedInUser = req.user;
            const connectionRequests = await ConnectionRequestsModel.find({
                $or:[
                    {fromUserId:loggedInUser._id,status:"accepted"},
                    {toUserId:loggedInUser._id,status:"accepted"}
                ]
            }).populate("fromUserId",["firstName"]).populate("toUserId",["firstName"])


            if(connectionRequests.length==0){
                return res.status(404).send("no connection is found")
            }

            const data = connectionRequests.map((row)=>{
                if(row.fromUserId._id.toString()===loggedInUser._id.toString()){
                    return row.toUserId;
                }

                return row.fromUserId;

            
            
        } )
            res.json({message:"these are your connections",data})
        
        
    }catch (error) {
            res.status(400).send("ERROR:"+error.message)
            
        }
    })

userRouter.get("/feed",
    userAuth,
    async(req,res)=>
        { 
        try {
        // user should see all the cards expcet
        // 1 his own card
        // 2 friend list card
        // 3 ignored card
        // 4 card to which friend request already sent

        const loggedInUser = req.user;
        const page = parseInt(req.query.page) || 1
        let limit = parseInt(req.query.limit) || 10
        limit = limit>50?50:limit

        const skip = (page-1)*limit

        // all the people whom i have sent the connection request or i received the connection request 

        const connectionRequests = await ConnectionRequestsModel.find({
            $or:[
                {fromUserId:loggedInUser._id},
                {toUserId:loggedInUser._id}
            ]
        }).select("fromUserId toUserId")

        const hideUserfromFeed = new Set();
         connectionRequests.forEach((request)=>{
            hideUserfromFeed.add(request.fromUserId.toString())
            hideUserfromFeed.add(request.toUserId.toString())
         });
        
         const users = await User.find({
            $and:[
                {_id:{$nin:Array.from(hideUserfromFeed)}},
                {_id:{$ne:loggedInUser._id}}
            ]
         }).select("firstName lastName").skip(skip).limit(limit)

         res.send(users)
            
        } catch (error) {
            res.status(400).send("ERROR:"+error.message)
            
        }

})
