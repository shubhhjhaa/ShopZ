import mongoose from "mongoose";

const sessionSchema = await mongoose.Schema({
  
    userID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    refreshTokenHash:{
        stype:String,
        required:true
    },
     userAgent:{ type:String },   // kaunsa browser/device
    ip:{ type:String },
    expiresAt:{
        type:Date,
        required:true,
        expires:0                 // is time pe MongoDB khud delete kar dega
    }
},{
    timestamps:true
});

const SessionModel = mongoose.model("session",sessionSchema);


export default SessionModel;