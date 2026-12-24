import mongoose from "mongoose";


const UserSchema = await mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:[true,"email should be unique"],
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["Customer","admin","seller"],
        default:"Customer"
    }
});

const User = await mongoose.model("user",UserSchema);

export default User;
