import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
     // user id aa jayegi jo auth-service se aayegi
          user:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            unique:true
          },

          items:[
            {
                productID:{
                    type:mongoose.Schema.Types.ObjectId,
                    required:true
                },
                quantity:{
                    type:Number,
                    required:true,
                    min:1,
                    validate:Number.isInteger
                }
            }
          ]

},{timestamps:true});


export const cartModel = mongoose.model("cart",cartSchema);           