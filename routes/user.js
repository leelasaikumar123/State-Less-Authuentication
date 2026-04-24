import express from "express";
import { userSignUp,userSignIn } from "../controllers/user.js";
export const router=express.Router();
router.post("/login",userSignIn);
router.post("/signup",userSignUp);