import mongoose from "mongoose"

async function dbConnection(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Db connected")
    }
    catch(err){
        console.log("DB not connected")
        console.log(err)
        process.exit(1)
    }
}
export {dbConnection}