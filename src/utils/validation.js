import validator from "validator";

export const validationSignup =(req)=>{
    const {firstName,lastName,email,password} =req.body

    if(!firstName||!lastName){
        throw new Error("name is required")
    }

    if(!validator.isEmail(email)){
        throw new Error("please enter a valid email")
    }

    if(!validator.isStrongPassword(password)){
        throw new Error("please enter a strong password")
    }

}

export const validateLogin = (req)=>{
    const {email,password} = req.body;

    if(!validator.isEmail){
        throw new Error("enter a valid email")
    }
}

export const AllowEditFields = (req)=>{
    const AllowFields = [
        "firstName",
        "lastName",
        "age",
        "about",
        "skills"
    ]

    if(!Object.keys(req.body).every((key)=>AllowFields.includes(key))){
        throw new Error("edit field in not in allowed field")
    }

}