import { userModel } from "../models/user.model.js"
import { ApiError } from "../utils/utils.apiError.js"
import jwt from "jsonwebtoken"
import { ApiResponse } from "../utils/utils.apiResponse.js"
import dotenv from "dotenv"
import { sendMail } from "../services/sendMails.js"
dotenv.config()

const registerUser=async function(req,res){
    const {email,name,password}=req.body
    const userExist=await userModel.findOne({
        email:email
    })  
    if(userExist)throw new ApiError(422,"User already exist email")

    let user=await userModel.create({
        email,name,password
    })
    const token=user.tokenGenerator()
    
    try {
        await sendMail(user.email,
             "Welcome to My Application",
                `
                <div style="font-family: Arial; padding: 20px;">
                    <h2>Welcome, ${user.fullName}!</h2>

                    <p>Your account has been
                    successfully created.</p>

                    <p>Thank you for joining us.</p>

                    <p>Regards,<br>
                    My Application Team</p>
                </div>
                `
        )
    } catch (error) {
        console.log("Welcome email failed:",error.message)
    }
    
    res.cookie("token",token)
    
    res.status(201).json(new ApiResponse(201,{
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },
        token
    },
    "Registration successful"))
}

const loginUser=async function(req,res){
    const{email,password}=req.body

    const user=await userModel.findOne({email}).select("password")
    if(!user)throw new ApiError(401,"email or password is invalid");
    const isValidPassword=await user.comparePassword(password);
    if(!isValidPassword)throw new ApiError(401,"Invalid password");
    const token=await user.tokenGenerator();
    res.cookie("token",token)
    res.status(200).json(new ApiResponse(200,{
        user,token
    },"login successful"))
}

export {registerUser,loginUser}