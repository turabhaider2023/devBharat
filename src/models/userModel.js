import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxlenth:30,
    },
    lastName:{
        type:String,
        trim:true,
        minlength:3,
        maxlenth:30,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    age:{
        type:Number
    },
    about:{
        type:String,
        defaut:"this is default description of the user"
    },
    imageUrl:{
        type:String
    },
    skills:{
        type:[String]
    }
},{timestamps:true});

export const User = mongoose.model("User",userSchema);