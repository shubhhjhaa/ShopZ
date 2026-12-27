import mongoose from "mongoose";
import { productModel } from "../models/product.model.js";
import { CreateProductService, deleteProductService, getAllProductsService, getProductByID, paginationService, updateProductService } from "../services/product.service.js";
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


export async function updateProductController(req,res){
    const {id} = req.params;
    const {sellerID} = req.user.id;

    // service call hogi
    const product = await updateProductService(id,sellerID,req.body);

    return res.status(200).json({
      success:true,
      message:"data upadated successfully",
      data:product
    })

}

export async function deleteProductController(req,res){
  const {id} = req.params;
  const {sellerID} = req.user.id;
  // service call kro 
    
   const product = deleteProductService(id,sellerID);
   return res.status(200).json({
    success:true,
    message:"product deleted successfully"
   })


}

// pagination 

export async function getAllProductsController(req,res){
  const page = Number(req.query.page ??1);
  const limit = Number (req.query.limit ?? 10);

  const {category,search} = req.query;

  // validation 

  if(!Number.isInteger(page) || page<1 || !Number.isInteger(limit) || limit<1 || limit>100){
    throw new AppError(400,"Invalid page number");

  }

  // service call
  const products = await paginationService(page,limit,search,category);

  return res.status(200).json({
    success:true,
    message:"products fetched successfully",
    data:products
  })
  

}