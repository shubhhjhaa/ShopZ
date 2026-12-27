import mongoose from "mongoose";
import { AppError } from "../../../product-service/src/utils/AppError";
import { AddToCartService } from "../../../product-service/src/services/CartService";

export async function AddToCartController(req,res){
       const {productID, quantity} = req.body;
       const userID = req.user.id;
    if(!mongoose.isValidObjectId(productID)){
        throw new AppError(400,"Invalid product ID")
       }
    if(!Number.isInteger(quantity)|| quantity<1){
        throw new AppError(400,"Invalid quantity")
       }
    
       // service call
   const addtoCart = await AddToCartService({quantity,productID,userID});

   return res.status(200).json({
    success:true,
    message:"product added to cart ",
    data:addtoCart
   })

}
export async function getCartController(req, res) {

    const userID = req.user.id;

    const cart = await getCartService(userID);

    return res.status(200).json({
        success: true,
        data: cart
    });
}