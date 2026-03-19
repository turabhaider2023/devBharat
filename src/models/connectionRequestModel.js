import mongoose from "mongoose";

const connectionRequestSchema = new mongoose.Schema({
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User", // refence to user collection
    },

    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
    },

    status:{
        type:String,
        enum:{
            values:["intrested","ignored","accepted","rejected"],
            message:`{VALUE} is not in allowed status`
        },
        required:true,
    }
    
},{timestamps:true})

connectionRequestSchema.index({fromUserId:1, toUserId:1});

export const ConnectionRequestsModel = mongoose.model("ConnectionRequestsModel",connectionRequestSchema)