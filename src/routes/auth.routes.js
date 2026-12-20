import { Router } from "express";
import { loginUser, registerUser } from "../controllers/user.controllers.js";

const route=Router()


route.post("/register",registerUser)
route.get("/login",loginUser)


export{route}