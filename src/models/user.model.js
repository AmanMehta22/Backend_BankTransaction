import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const userSchema=new mongoose.Schema({
    email:{
        type:String,
        unique:[true,"email already registered"],
        required:[true,"email is required for registering user"],
        trim:true,
        lowercase:true,
        match:[/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,"enter a valid email"]
    },
    name:{
        type:String,
        trim:true,
        required:[true,"name is required for registering user"],
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password is required for registering user"],
        trim:true,
        minlength:[6,"password should be greater than 6 character"],
        select:false
    }
},{timestamps:true}
)

userSchema.pre("save",async function(){
    if(!this.isModified("password"))return;
    this.password= await bcrypt.hash(this.password,10)
})

userSchema.methods.comparePassword=async function(password){
    return await (bcrypt.compare(password,this.password))
}

userSchema.methods.tokenGenerator=async function(){
    return jwt.sign({
        _id:this._id,
        email:this.email,
        name:this.name
    },
    process.env.JWT_SECRET,{expiresIn:"3d"}
    )
}

const userModel=mongoose.model("user",userSchema)

export {userModel}