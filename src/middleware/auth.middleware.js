import { userModel } from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { ApiError } from "../utils/utils.apiError.js";
import { ApiResponse } from "../utils/utils.apiResponse.js";

const authMiddleware=async function(req,res,next){
    const token=req.cookies.token||req.headers.authorization?.split(" ")[1]
    if(!token)return res.status(401).json(new ApiError(401,"Unauthorized request, token is missing"));
    try {
        const decode=jwt.verify(token,process.env.JWT_SECRET)
        const user=await userModel.findOne({_id:decode._id})
        if(!user)return res.status(401).json(new ApiError(401,"User not found"))
        req.user=user;
        next();
    } catch (error) {
        return res.status(401).json(new ApiError(401,"Unauthorized request, token is invalid"))
    }
}
export{authMiddleware}