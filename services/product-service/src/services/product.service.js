import { productModel } from "../models/product.model.js";

export async function productService(req,res){
    const product = await productModel.create(data);
    return product;
}