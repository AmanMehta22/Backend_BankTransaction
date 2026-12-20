import express, { Router } from "express"
import { route } from "./auth.routes.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { createAccount } from "../controllers/account.controller.js";

const router=Router();

router.post("/create",authMiddleware,createAccount)

export{router as accountRouter}