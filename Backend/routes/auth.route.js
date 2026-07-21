import express from "express";
import { Login, logOut, Signup } from "../controllers/auth.controller.js";

const authRouter = express.Router()

authRouter.post("/signup", Signup)
authRouter.post("/signin" , Login)
authRouter.get("/logout" , logOut)

export default authRouter;