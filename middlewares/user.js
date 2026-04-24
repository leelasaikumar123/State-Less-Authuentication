import { returnUser } from "../services/user.js";
export function loginMiddleWare(req,res,next){
    const userToken=req.cookies.My_Cookie;
    if(! userToken){
        res.redirect("/login");
    }
    const email=returnUser(userToken);
    console.log(email);
    req.email=email;
    next();
}