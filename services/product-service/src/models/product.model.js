import mongoose from "mongoose";


const productSchema = mongoose.Schema({

   name:{
    type:String,
    required:true,
    trim:true
   },
   description:{
    type:String,
    required:true
   },
   price:{
    type:Number,
    required:true,
    min:0
   },
   quantity:{
    type:Number,
    required:true,
    min:0
   },
   images:{
    type:[String],
    default:[]
   },
   sellerID:{
    type:mongoose.Schema.Types.ObjectId,
    required:true
   },
   isActive:{
    type:Boolean,
    default:true
   }

},{timestamps:true});


export const productModel = mongoose.model("product",productSchema);

