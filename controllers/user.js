import { User } from "../models/user.js";
import { generateWebToken } from "../services/user.js";
export function userSignUp(req,res){
    const {name,email,password}=req.body;
   User.create({
    name,
    email,
    password
   });
  return res.redirect("/");
};
export function userSignIn(req,res){
    const {email,password}=req.body;
    const user=User.findOne({email,password});
      const token=generateWebToken(email);
      res.cookie("My_Cookie",token);
     return res.redirect("/");
}