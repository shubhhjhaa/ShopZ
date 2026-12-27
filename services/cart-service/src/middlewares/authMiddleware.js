import jwt from "jsonwebtoken";
import { cartModel } from "../models/cart.model";
import { AppError } from "../../../product-service/src/utils/AppError";
import { config } from "../../../product-service/src/config/config";

export async function authMiddleware(req,res,err,next){
 
// token nikalo

const token = req.headers.authorization?.split(" ")[1];

if(!token){
    throw new AppError(401,"unauthorized access");
}
try{
    req.user = jwt.verify(token,config.JWT); // Token verify karke decoded payload ko req.user mein store kiya
}
catch(error){
    console.log('some error occured');
    
}
next();


}