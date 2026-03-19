import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        mongoose.connect("mongodb://localhost:27017/Bharat")
        console.log("successfully connected to database")
    } catch (error) {
        throw new Error("ERROR:"+error.message)
        
    }
}