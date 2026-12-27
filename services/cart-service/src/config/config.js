import dotenv from "dotenv";
import { AppError } from "../utils/AppError";

if(!process.env.PORT){
    throw new AppError(400,"PORT is not configured")
}
if(!process.env.MONGO_URI){
    throw new AppError(400,"MONGO_URI is not present")
}

export const config ={
    PORT : process.env.PORT,
    MONGO_URI: process.env.MONGO_URI
}