import express from "express";
import { userAuth } from "../middlewares/authMiddleware.js";
import {AllowEditFields} from "../utils/validation.js";
import {User} from "../models/userModel.js";
import bcrypt from "bcrypt";


export const profileRouter = express.Router()




profileRouter.get("/profile/view",userAuth,async(req,res)=>{
 try {

    const user = req.user;

    res.status(200).send(user)
    
    
 } catch (error) {
    res.status(400).send("ERROR:"+error.message)
    
 }
})

profileRouter.patch("/profile/edit",userAuth,async(req,res)=>{
    try {

        AllowEditFields(req)

        const user = req.user;
        
        Object.keys(req.body).forEach((field)=>{
            user[field]=req.body[field]
        })

        await user.save()

        
        res.status(200).json({message:"user updated successfully",data:user})
        }

        
        
    catch (error) {

        res.status(400).send("ERROR:"+error.message)
        
    }})

profileRouter.patch("/profile/password",userAuth,async(req,res)=>{
    try {
         

         const user = await User.findById(req.user._id)

         const {currentPassword,newPassword,confirmPassword}=req.body;
         if(!currentPassword||!newPassword||!confirmPassword){
            return res.status(400).send("all fields are required")
         }

         if(newPassword!==confirmPassword){
            return res.status(400).send("password do not match")
         }

         const isPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        )

        if(!isPasswordValid){
            return res.status(400).send("current password is wrong")
        }

        const passwordHash = await bcrypt.hash(newPassword,10)

        user.password = passwordHash

        await user.save()
        res.clearCookie("token")

        res.send("password updated successfully")
        

    } catch (error) {

        res.status(400).send("ERROR:"+error.message)
        
    }

})

profileRouter.delete("/profile/delete",userAuth,async(req,res)=>{
    try {
        const user = req.user;

        await user.deleteOne()

        res.status(200).json({message:"user deleted successfully"})

    
        
    } catch (error) {
        res.status(400).send("ERROR:"+error.message)
    }
})
