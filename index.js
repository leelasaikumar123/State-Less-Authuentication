import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { router } from "./routes/user.js";
import { loginMiddleWare } from "./middlewares/user.js";
const app=express();
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({extended:true}));
app.use("/user",router);
await mongoose.connect("mongodb://localhost:27017/state-less");
app.get("/",loginMiddleWare,(req,res)=>{
   return res.send("Tanuja Naidu & Leela Sai Kumar");
})
app.get("/login",(req,res)=>{
   return res.render("login.ejs");
})
app.get("/signup",(req,res)=>{
  return  res.render("signup.ejs");
})
app.listen(3000,()=>{
    console.log("application running at port 3000");
})