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

export async function updateProductService(data) {
    const {name,description,price,quantity,images} = data;

   const product = await productModel.findOneAndUpdate({_id:id , SellerID},{name,description,price,images},{new:true,runValidators:true});

   if(!product){
    throw new AppError(404,"no product found")
   }
      return product;
}

export async function deleteProductService(data){
    const {id,SellerID} = data;
    
    // product ko active se disable krdo

    const product = await productModel.findOneAndUpdate({_id:id,SellerID},{isActive:false},{new:true});
    if(!product){
        throw new AppError(404,"product not found");
    }

    return product;

}

export async function getAllProductsService(data){
   const {page,limit } = data;
    const skip = (page-1)*limit;
    // sbse phele data fetch krega 
    const products = await productModel.find({
        isActive:true
    })
    .sort({_id:-1})
    .skip(skip)
    .limit(limit)

    const totalProducts = await productModel.countDocuments({
        isActive:true
    })

    const totalPages = Math.ceil(totalProducts/limit);

    return {
        products,
        totalProducts,
        totalPages,
        currentPage:page,
        limit
    }
}