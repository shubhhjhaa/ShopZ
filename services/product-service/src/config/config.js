import dotenv from "dotenv";
import { AppError } from "../utils/AppError.js";

dotenv.config({ path: new URL("../.env", import.meta.url) });

if(!process.env.PORT){
    throw new AppError(400,"PORT is not configured")
}
if(!process.env.MONGO_URI){
    throw new AppError(400,"MONGO_URI is not configured")
}

export const config ={
    PORT : process.env.PORT,
    MONGO_URI: process.env.MONGO_URI
}
