import User from "../models/user.model.js";
import { sendOtpService } from "../services/OtpService.js";
import { loginService, SignUpService } from "../services/SignupService.js";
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

// Signup controller 

export async function SignUpController(req,res){

    const {email,name,role,otp,password} = req.body;

    if(!email || !password || !otp || !role || !name){
        throw new AppError(400,"please fill all the details")
    }

    // otp should be of 4 digits

     if(String(otp).length !== 4){
        throw new AppError(422,"Otp should be of 4 digits")
     }
     
     if(password.length<8){
        throw new AppError(422,"Password should be of 8 digits")
     }
    
    // service call 
    const Signup = await SignUpService({email,otp,name,role,password});

    res.status(200).json({
        success:true,
        message:"signup success",
        data:Signup
    })

}

// login controller 
export async function loginController(req,res){
    const {email,password} = req.body;
    if(!email || !password){
        throw new AppError(422,"please fill all the details")
    }
    
    // password validation
    if(password.length<8){
    throw new AppError(422,"Password should be of 8 digits")
    }

    // service ko call krdo

   const Login = await loginService({email,password});

   res.status(200).json({
    success:true,
    message:"login successfully",
    data:Login
   })

}

