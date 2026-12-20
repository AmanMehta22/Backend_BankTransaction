import { ApiResponse } from "../utils/utils.apiResponse.js"

const health=async function(req,res){
    res.status(200).json(new ApiResponse(200, "server is healthy"))
}
export{health}