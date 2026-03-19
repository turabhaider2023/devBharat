import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";
export const userAuth = async(req,res,next)=>{
    try {
        const {token} = req.cookies;
        if(!token){
            return res.status(401).send("please login")
        }

        const decoded = jwt.verify(token,"DEV@1234")

        const {_id} = decoded

        const user = await User.findById(_id).select("-password")
        
       if(!user){
        return res.status(404).send("user not found")
       }

       req.user = user;

        next()
    } catch (error) {

        res.status(400).send("ERROR:"+error.message)
        
    }

}