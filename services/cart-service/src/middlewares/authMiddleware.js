import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { config } from "../config/config.js";

export async function authMiddleware(req,res,next){

// token nikalo

const token = req.headers.authorization?.split(" ")[1];

if(!token){
    throw new AppError(401,"unauthorized access");
}
try{
    req.user = jwt.verify(token,config.JWT); // Token verify karke decoded payload ko req.user mein store kiya
}
catch(error){
    throw new AppError(401,"Invalid or expired token");
}
next();


}
