import dotenv from "dotenv";
dotenv.config({ path: new URL("../.env", import.meta.url) });

if(!process.env.PORT){
  throw new Error("Port is not configured")
   process.exit(1) // failure due to an error 
}
if(!process.env.MONGO_URI){
  throw new Error("MONGO_URI is not configured")
   process.exit(1) // failure due to an error 
}

const config = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    MAIL_SERVICE_URL: process.env.MAIL_SERVICE_URL,
    JWT: process.env.JWT,
    JWT_REFRESH : process.env.JWT_REFRESH
}

export default config;