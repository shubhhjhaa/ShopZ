import config from "../config/config.js";
import User from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import jwt from "jsonwebtoken";


export async function SignUpService(data){
    const {email, name, password, role, otp} = data;
  
    // check existing user 
    const RegUser = await User.findOne({email});
   if(RegUser){
    throw new AppError(409,"User already exists")
   }

   // otp match krenge 

     const latestOtp = await OtpModel.findOne({email:email}).sort({createdAt:-1}); // latest otp mil jayega

   if(latestOtp !== otp){
    throw new AppError(422,"otp not matched")
   }

   // password hash kroo
   const hashedPassword = crypto.createHash("sha256").update("password").digest("hex");

   const newUser = await User.create({
           name:name,
           email:email,
           role:role,
           password:hashedPassword
   });

   const payload = {
    id: newUser._id
   }

   const token = await jwt.sign(payload,config.JWT,{expiresIn:"15m"});

   return newUser

}