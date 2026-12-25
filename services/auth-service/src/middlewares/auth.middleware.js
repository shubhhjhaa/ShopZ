import config from "../config/config.js";
import { AppError } from "../utils/AppError.js";
import jwt from "jsonwebtoken";

// protected routes pe lagega, access token check krega
export function authMiddleware(req,res,next){
    const header = req.headers.authorization;   // "Bearer <token>"

    if(!header || !header.startsWith("Bearer ")){
        throw new AppError(401,"please login first")
    }

    const token = header.split(" ")[1];

    try{
        req.user = jwt.verify(token,config.JWT);   // { id, role, sid }
    }catch(error){
        throw new AppError(401,"token expired or invalid")
    }

    next();
}
