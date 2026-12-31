import axios from "axios";
import { config } from "../config/config.js";
import { AppError } from "../utils/AppError.js";
import { cartModel } from "../models/cart.model.js";

export async function AddToCartService(data){
   const {productID,userID,quantity} = data;
   // product service ko call kro

   const response = await axios.get(`${config.PRODUCT_SERVICE_URL}/api/v1/product/products/${productID}`,{timeout:5000});

   const product = response.data.data; // product service k res mein data k andar data h

   // user ki cart nikalo
   let cart = await cartModel.findOne({user:userID});
   if(!cart){
      cart = new cartModel({user:userID, items:[]});
   }

   // product phele se cart mein h toh quantity badhao, nhi toh naya item daalo
   const item = cart.items.find((i) => i.productID.toString() === productID);
   const totalQuantity = item ? item.quantity + quantity : quantity;

    if(product.quantity<totalQuantity){
        throw new AppError(400,"Insufficient stock")
    }

   if(item){
      item.quantity = totalQuantity;
   }else{
      cart.items.push({productID,quantity});
   }

   await cart.save();
   return cart;
}
export async function getCartService(userID) {

    const cart = await cartModel.findOne({ user:userID });

    if (!cart) {
        return {
            items: [],
            totalAmount: 0
        };
    }

    const items = [];
    let totalAmount = 0;

    for (const item of cart.items) {

        // Product Service se details lo
        const response = await axios.get(
            `${config.PRODUCT_SERVICE_URL}/api/v1/product/products/${item.productID}`,
            { timeout: 5000 }
        );

        const product = response.data.data;

        const subtotal = product.price * item.quantity;

        totalAmount += subtotal;

        items.push({
            productID: item.productID,
            name: product.name,
            price: product.price,
            images: product.images,
            quantity: item.quantity,
            subtotal
        });
    }

    return {
        items,
        totalAmount
    };
}
