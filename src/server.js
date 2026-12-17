import dotenv from "dotenv"
import { app } from "./app.js";
import { dbConnection } from "./db.js";

dotenv.config()

const PORT = process.env.PORT|5000

try {
    await dbConnection()
    app.listen(PORT,()=>{
        console.log(`Server is running on port : ${PORT}`)
    })
    
} catch (error) {
    console.log("Server crashed :",err)
    process.exit(1)
}
