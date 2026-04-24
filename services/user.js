import jwt from "jsonwebtoken";
const secreatKey="tanu";
export function generateWebToken(email){
    return jwt.sign(email,secreatKey);
}
export function returnUser(token){
    return jwt.verify(token,secreatKey);
}