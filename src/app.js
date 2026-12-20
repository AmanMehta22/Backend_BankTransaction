import express from "express"
import { route as authRoute} from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import { health } from "./controllers/health.controller.js"
import { accountRouter } from "./routes/accounts.routes.js"
const app=express()

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRoute)
app.use("/api/accounts",accountRouter)
app.use("/health",health)
export {app}
