import {connectDB} from "./config/db.js";
import express from "express";
import cookieParser from "cookie-parser";
import {authRouter} from "./routers/authRouter.js";
import {profileRouter} from "./routers/profileRouter.js";
import {requestRouter} from "./routers/requestRouter.js";
import {userRouter} from "./routers/userRouter.js";


const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/",authRouter)
app.use("/",profileRouter)
app.use("/",requestRouter)
app.use("/",userRouter)



const connectToServer = async()=>{
    try {
        await connectDB()
        app.listen(3000,()=>{
            console.log("the server is running at port 3000")});
    } catch (error) {
        console.error("ERROR:"+error.message)
        
    }
}

connectToServer()
