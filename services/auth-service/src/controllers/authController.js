import User from "../models/user.model.js";
import { sendOtpService } from "../services/OtpService.js";
import { loginService, SignUpService } from "../services/SignupService.js";
import { refreshService, logoutService, logoutAllService } from "../services/sessionService.js";
import { AppError } from "../utils/AppError.js";
AppError

// refresh token wali cookie k options
const cookieOptions = {
    httpOnly:true,                                  // JS se read nhi hogi
    secure: process.env.NODE_ENV === "production",  // production (https) mein true
    sameSite:"strict",
    maxAge:7*24*60*60*1000                          // 7 din
}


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
    const Signup = await SignUpService({email,otp,name,role,password,userAgent:req.headers["user-agent"],ip:req.ip});

    // refresh token cookie mein, baaki json mein
    res.cookie("refreshToken",Signup.refreshToken,cookieOptions);

    res.status(201).json({
        success:true,
        message:"signup success",
        data:{ accessToken:Signup.accessToken, user:Signup.user }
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

   const Login = await loginService({email,password,userAgent:req.headers["user-agent"],ip:req.ip});

   // refresh token cookie mein, baaki json mein
   res.cookie("refreshToken",Login.refreshToken,cookieOptions);

   res.status(200).json({
    success:true,
    message:"login successfully",
    data:{ accessToken:Login.accessToken, user:Login.user }
   })

}

// refresh controller - naya access token
export async function refreshController(req,res){
    const refreshToken = req.cookies.refreshToken;

    const Tokens = await refreshService(refreshToken);

    // nayi refresh token cookie set krdo
    res.cookie("refreshToken",Tokens.refreshToken,cookieOptions);

    res.status(200).json({
        success:true,
        message:"token refreshed",
        data:{ accessToken:Tokens.accessToken }
    })
}

// logout controller - sirf is device se
export async function logoutController(req,res){
    await logoutService(req.cookies.refreshToken);

    res.clearCookie("refreshToken",cookieOptions);

    res.status(200).json({
        success:true,
        message:"logout successfully"
    })
}

// logout all controller - saare devices se
export async function logoutAllController(req,res){
    await logoutAllService(req.user.id);   // req.user authMiddleware se aaya

    res.clearCookie("refreshToken",cookieOptions);

    res.status(200).json({
        success:true,
        message:"logout from all devices"
    })
}

