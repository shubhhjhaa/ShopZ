import mongoose from "mongoose";
import { productModel } from "../models/product.model.js";
import { CreateProductService, getAllProductsService, getProductByID } from "../services/product.service.js";
import { AppError } from "../utils/AppError.js";

export async function CreateProductController(req,res){
    const {name,description,price,quantity,images } = req.body;
  // validation lgayenge 
  if(price<0 || quantity<0){
    throw new AppError(422,"please input valid details");
  }
  // seller id jwt payload se nikalenge 
  const sellerID = req.user.id;

  // service call
  
  const createProduct = await CreateProductService({
    name,quantity,description,price,images
  });

  res.status(201).json({
    success:true,
    message:"product created successfully",
    data:createProduct
  })

}

export async function getAllProductsController(req,res){
 // service call 
  const AllProducts = await getAllProductsService();
  return res.status(200).json({
    success:true,
    message:"products fetched successfully",
    data:AllProducts
  });

}

export async function getProductById(req,res){
  const {id} = req.params;
   
  if(!mongoose.isValidObjectId(id)){
    throw new AppError(400,"invalid product id");
   }
   // service call
   const product = await getProductByID({id});
   
   return res.status(200).json({
    success:true,
    data:product
   })
}