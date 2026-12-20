import express from "express"
import mongoose from "mongoose"

const accountSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[true,"Account must be associated with a user"],
        index:true  //it uses the B+ tree to store structured db by the user
    },
    status:{
        type:String,
        enum:{
            values:["ACTIVE","FROZEN","CLOSED"],
            message:"status can be either ACTIVE, FROZEN or CLOSED"
        },
        default:"ACTIVE"
    },
    currency:{
        type:String,
        required:[true,"currency is required"],
        default:"INR"
    }
},{
    timestamps:true
})

accountSchema.index({user:1,status:1})//compound index

const User=mongoose.model("account",accountSchema)
export{User as accountModel}