import jwt from "jsonwebtoken";
import { config } from "../config/config";
import { AppError } from "../utils/AppError";

// yeh bs check krega user authenticated h ya nhi 

export async function authMiddleware(req,res,next) {
    // token nikalo
    const token = req.headers.authorization?.split(" ")[1];

    // token nhi aaya toh error de do

    if(!token){
        throw new AppError(401,"please login first")
    }
    try{
        req.user = jwt.verify(token,config.JWT);
    }
    catch(error){
            throw new AppError(401, "Invalid or expired token");
    }
    next();
}