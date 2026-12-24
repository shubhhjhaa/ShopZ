import User from "../models/user.model.js";
import { sendOtpService } from "../services/OtpService.js";
import { AppError } from "../utils/AppError.js";
AppError


// phele Otp bhejne wla 

export async function SendOtpController(req,res){

   const {name,email,password,role} = req.body;
   if(!name || ! email || ! password || !role){
    return res.status(422).json({
        message:"all fields are required"
    })
   }
    // password validation
    if(password.length<8){
       throw new AppError(400,"Password should be of 8 digits")
    }

    // service call 
    await sendOtpService({name,email,password,role});
    res.status(200).json({
        message:"otp sent successfully"
    })
}