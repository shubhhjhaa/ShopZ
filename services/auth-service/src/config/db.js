import mongoose from "mongoose";
import config from "./config.js";


async function ConnectDB(){
    try{
    await mongoose.connect(config.MONGO_URI);
    console.log("db connected successfully")
        }
    catch(error){
        console.log("db connection error")
    }
}

export default ConnectDB;
