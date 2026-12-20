import mongoose from "mongoose";

const transactionSchema=new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transaction must be associated with a from account"],
        index:true
    },
    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transaction must be associated with a from account"],
        index:true
    },
    status:{
        type:String,
        enum:{
            value:["PENDING","COMPLETE","FAILED","REVERSED"],
            message:"Status can be either PENDING, COMPLETE, REVERSED or FAILED"
        },
        default:"PENDING"
    },
    amount:{
        type:Number,
        required:[true,"Amount is required for cerating the transactionModel"],
        min:[0,"Transaction amount cannot be negative"]
    },
    idempotencyKey:{
        type:String,
        required:[true,"Idempotency key is required for creating a transactionModel"],
        index:true,
        unique:true
    },
},{timestamps:true})

const transactionModel=mongoose.model("transactionModel",transactionSchema)
export{transactionModel}