import mongoose from "mongoose";
const userSchems=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
         type:String,
         required:true
    }
});
export const User=mongoose.model("User",userSchems);