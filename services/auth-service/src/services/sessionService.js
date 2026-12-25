import config from "../config/config.js";
import SessionModel from "../models/session.model.js";
import User from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import mongoose from "mongoose";

const SEVEN_DAYS = 7*24*60*60*1000;

   // ye function token ko hash krne k liye h
function hashToken(token){
    return crypto.createHash("sha256").update(token).digest("hex");
}

    // har baar token bnati h
function generateTokens(user,sessionId){
    const accessToken = jwt.sign({id:user._id, role:user.role, sid:sessionId},config.JWT,{expiresIn:"15m"});
    // jwtid random h taaki har baar naya refresh token bane
    const refreshToken = jwt.sign({id:user._id, sid:sessionId},config.JWT_REFRESH,{expiresIn:"7d", jwtid:crypto.randomUUID()});
    return {accessToken,refreshToken};
}

// login / signup k baad naya session bnao
export async function createSessionService(user,userAgent,ip){
    // session id phele bna lo taaki token mein daal sake
    const sessionId = new mongoose.Types.ObjectId();

    const {accessToken,refreshToken} = generateTokens(user,sessionId);

    await SessionModel.create({
        _id:sessionId,
        userID:user._id,
        refreshTokenHash:hashToken(refreshToken),
        userAgent:userAgent,
        ip:ip,
        expiresAt:new Date(Date.now() + SEVEN_DAYS)
    })

    return {accessToken,refreshToken};
}

// access token expire hone pe naya token do
export async function refreshService(refreshToken){
    if(!refreshToken){
        throw new AppError(401,"please login again")
    }

    // token check kro
    let decoded;
    try{
        decoded = jwt.verify(refreshToken,config.JWT_REFRESH);
    }catch(error){
        throw new AppError(401,"please login again")
    }

    // session dhundo
    const session = await SessionModel.findById(decoded.sid);
    if(!session){
        throw new AppError(401,"please login again")   // logout ho chuka ya expire
    }

    // hash match kro, match nhi hua mtlb purana/chori wala token use hua h
    if(session.refreshTokenHash !== hashToken(refreshToken)){
        await SessionModel.deleteOne({_id:session._id});
        throw new AppError(401,"please login again")
    }

    // user nikalo (role ko token mein daalna h)
    const user = await User.findById(session.userID);
    if(!user){
        await SessionModel.deleteOne({_id:session._id});
        throw new AppError(401,"please login again")
    }

    // naye token bnao (rotation), purana refresh token ab kaam nhi krega
    const tokens = generateTokens(user,session._id);

    session.refreshTokenHash = hashToken(tokens.refreshToken);
    session.expiresAt = new Date(Date.now() + SEVEN_DAYS);
    await session.save();

    return tokens;
}

// sirf is device se logout
export async function logoutService(refreshToken){
    if(!refreshToken){
        return;
    }
    try{
        const decoded = jwt.verify(refreshToken,config.JWT_REFRESH);
        await SessionModel.deleteOne({_id:decoded.sid});
    }catch(error){
        // token galat/expire h toh session waise bhi kaam ka nhi
    }
}

// saare devices se logout
export async function logoutAllService(userId){
    await SessionModel.deleteMany({userID:userId});
}
