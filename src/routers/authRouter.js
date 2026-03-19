import express from "express";
import {validationSignup} from "../utils/validation.js";
import {User} from "../models/userModel.js";
import bcrypt from "bcrypt";
import {validateLogin} from "../utils/validation.js";
import jwt from "jsonwebtoken";



export const authRouter = express.Router();

authRouter.post("/signup",async(req,res)=>{

    
    try {
        validationSignup(req);

        const {firstName,lastName,email,password,skills} = req.body

        const alreadyExist = await User.findOne({email})
        if(alreadyExist){
            return res.status(404).send("user already exists")
        }

        if(skills.length>6){
            return res.send("skills can not be more than 6")
        }
        // bcrypt the password
        const passwordHash = await bcrypt.hash(password,10)
        const user = new User({
            firstName,
            lastName,
            email,
            password:passwordHash,
            skills
        })

        await user.save()
        res.send("user added sucessfully");
    } catch (error) {
        res.status(400).send("ERROR:"+error.message)

        
    }
})

authRouter.post("/login",async(req,res)=>{
    try {
        validateLogin(req)
        const {email,password} = req.body

        const user = await User.findOne({email})

        if(!user){
            return res.send("please signup first")
        }

        const token = jwt.sign({_id:user._id}
            ,"DEV@1234",
            {expiresIn:"7d"})

            console.log(token)

        const isValidUser = await bcrypt.compare(password,user.password)



        if(isValidUser){
            res.cookie("token",token)
        }

        res.status(200).json({message:"user login successfully",data:user})
    } catch (error) {

        res.status(400).send("error in login:"+error.message)
        
    }

})

authRouter.post("/logout",(req,res)=>{
    res.cookie("token",null,{
        expires:new Date(Date.now())
    }).send("user logout successfully")
})
