import dotenv from "dotenv";
import { AppError } from "../utils/AppError.js";

dotenv.config({ path: new URL("../.env", import.meta.url) });

if(!process.env.PORT){
   throw new AppError(400,"PORT is not configured")
}
if(!process.env.MAIL_USER || !process.env.MAIL_PASS){
   throw new AppError(400,"MAIL_USER / MAIL_PASS is not configured")
}

const config = {
    PORT: process.env.PORT,
    MAIL_HOST: process.env.MAIL_HOST || "smtp.gmail.com",
    MAIL_PORT: Number(process.env.MAIL_PORT) || 587,
    MAIL_USER: process.env.MAIL_USER,
    MAIL_PASS: process.env.MAIL_PASS
}

export default config;
