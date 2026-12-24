import mongoose from "mongoose";

const otpSchema = await mongoose.Schema({

    otp:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    createdAt:{
        type: Date,
        default: Date.now,
        expires: 300
    }

});

const OtpModel = await mongoose.model("otp",otpSchema);

export default OtpModel;