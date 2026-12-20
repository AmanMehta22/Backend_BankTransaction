import { userModel } from "../models/user.model";
import jwt from "jsonwebtoken"
import { ApiError } from "../utils/utils.apiError";

const authMiddleware=async function(req,res){
    const token=req.cookies.token||req.headers.authorization?.split(" ")[1]
    if(!token)return res.status(401).json(new ApiError(401,"Unauthorized request, token is missing"));
    try {
        const decode=jwt.verify(token,process.env.JWT_SECRET)
        const user=await userModel.findOne(decode.userId)
        req.user=user;
    } catch (error) {
        return res.status(401).json(401,"Unauthorized request, token is invalid")
    }
}
export{authMiddleware}