import { accountModel } from "../models/account.model.js";
import { ApiResponse } from "../utils/utils.apiResponse.js";

const createAccount=async function(req,res){
    const {user}={user:req.user};
    const account=await accountModel.create({
        user:user._id
    })
    res.status(201).json(new ApiResponse(201,account))
}
export{createAccount}