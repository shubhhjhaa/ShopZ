import dotenv from "dotenv";
import { AppError } from "../utils/AppError.js";

dotenv.config({ path: new URL("../../.env", import.meta.url) }); // .env cart-service folder mein h

if(!process.env.PORT){
    throw new AppError(400,"PORT is not configured")
}
if(!process.env.MONGO_URI){
    throw new AppError(400,"MONGO_URI is not present")
}

export const config ={
    PORT : process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    PRODUCT_SERVICE_URL: process.env.PRODUCT_SERVICE_URL,
    JWT: process.env.JWT
}
