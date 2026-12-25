import User from "../models/user.model.js";
import OtpModel from "../models/otp.model.js";
import { AppError } from "../utils/AppError.js";
import crypto from "crypto";
import { createSessionService } from "./sessionService.js";


export async function SignUpService(data){
    const {email, name, password, role, otp, userAgent, ip} = data;
  
    // check existing user 
    const RegUser = await User.findOne({email});
   if(RegUser){
    throw new AppError(409,"User already exists")
   }

   // otp match krenge 

     const latestOtp = await OtpModel.findOne({email:email}).sort({createdAt:-1}); // latest otp mil jayega

   if(!latestOtp){
    throw new AppError(422,"otp expired, please request a new one")
   }
   if(latestOtp.otp !== String(otp)){
    throw new AppError(422,"otp not matched")
   }

   // password hash kroo
   const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

   const newUser = await User.create({
           name:name,
           email:email,
           role: role === "seller" ? "seller" : "Customer", // admin signup se nahi ban sakta
           password:hashedPassword
   });

   // otp use ho gaya, ab delete krdo
   await OtpModel.deleteMany({email:email});

   // session bnao, access + refresh token milega
   const {accessToken,refreshToken} = await createSessionService(newUser,userAgent,ip);

   return { accessToken, refreshToken, user:{
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role }
    };

}

export async function loginService(data){
    const {email,password,userAgent,ip} = data;

    // user search krenge 
    const IsRegUser = await User.findOne({email});

    if(!IsRegUser){
        throw new AppError(401,"invalid email or password")
    }
    // password hash
    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");
   // password match krlo
   if(IsRegUser.password !== hashedPassword){
    throw new AppError(401,"invalid email or password")
   }
   // session bnao, access + refresh token milega
   const {accessToken,refreshToken} = await createSessionService(IsRegUser,userAgent,ip);

  return { accessToken, refreshToken, user:{
      id: IsRegUser._id,
      name: IsRegUser.name, 
      email: IsRegUser.email, 
      role: IsRegUser.role } 
    }; // client ko token and yeh details deni h but password nhi 

}