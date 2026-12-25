import jwt from "jsonwebtoken";
import { config } from "../config/config";
import { AppError } from "../utils/AppError";

export async function SellerMiddleware(req,res,next,err){
   // yha token verify nhi krna h because woh auth middleware already kr rha h

   if(req.user.role !== "seller"){
    throw new AppError(403,"only sellers are allowed")
   }
   
   next();


  }