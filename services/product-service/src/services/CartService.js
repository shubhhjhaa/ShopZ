import axios from "axios";
import { config } from "../config/config.js";
import { AppError } from "../utils/AppError.js";

export async function AddToCartService(data){
   const {productID,userID,quantity} = data;
   // product service ko call kro 

   const response = await axios.get(`https://localhost/3006/products/${productID}`,{timeout:5000});

   const product = response.data.data; // product service k res mein data k andar data h
    if(product.quantity<quantity){
        throw new AppError(400,"Insufficient stock")
    }
}
export async function getCartService(userID) {

    const cart = await cartModel.findOne({ userID });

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
            `${config.PRODUCT_SERVICE_URL}/products/${item.productID}`,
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