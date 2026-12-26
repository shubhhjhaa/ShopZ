import { productModel } from "../models/product.model.js";
import { AppError } from "../utils/AppError.js";

export async function CreateProductService(data){
    const product = await productModel.create(data);
    return product;
}

export async function getAllProductsService(){
    const products = await productModel.find({
        isActive:true
    });
    return products;
}


export async function getProductByID(data){
    const product = await productModel.findOne({
        _id:data,
        isActive:true
    });
    if(!product){
        throw new AppError(404,"product not found")
    }
    return product;
}