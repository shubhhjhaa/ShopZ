import OtpModel from "../models/otp.model.js";
import User from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import Otp from "otp-generator";
import axios from "axios";
import config from "../config/config.js";
import { otpTemplate } from "../templates/otpTemplate.js";

export async function sendOtpService(data){
    const {name,email,password,role} = data;
    // ab email check kro
    const IsExisting = await User.findOne({email});
    if(IsExisting){
        throw new AppError(409,"email is already registered")
    }
    // signup k page pe click krne k baad
    // 1. Otp generate
    // 2. send otp
    const newOtp = await Otp.generate(4,{
        upperCaseAlphabets:false,
        lowerCaseAlphabets:false,
        specialChars:false
    })

    // otp ko save kroge db mein email k sath
    const OtpDoc = await OtpModel.create({
        email:email,
        otp:newOtp
    })

    // mail-service ko call kro, wo email bhejega
    await axios.post(`${config.MAIL_SERVICE_URL}/send-mail`,{
        email:email,
        subject:"Your ShopZ verification code",
        from:"ShopZ",
        body:otpTemplate(name,newOtp)
    })

    return OtpDoc;
}
