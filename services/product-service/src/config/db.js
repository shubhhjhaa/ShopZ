import mongoose, { mongo } from "mongoose";
import { config } from "./config.js";

export async function ConnectDB(){
    try{
         await mongoose.connect(config.MONGO_URI);
         console.log("db is connected");
         
    }
    catch(error){
          console.log('db is not connected');
          
    }
}