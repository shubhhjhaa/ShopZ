import { productModel } from "../models/product.model.js";
import { productService } from "../services/product.service.js";
import { AppError } from "../utils/AppError.js";

export async function productController(req,res){
    const {name,description,price,quantity,images } = req.body;
  // validation lgayenge 
  if(price<0 || quantity<0){
    throw new AppError(422,"please input valid details");
  }
  // seller id jwt payload se nikalenge 
  const sellerID = req.user.id;

  // service call
  
  const createProduct = await productService({
    name,quantity,description,price,images
  });

  res.status(201).json({
    success:true,
    message:"product created successfully",
    data:createProduct
  })

}