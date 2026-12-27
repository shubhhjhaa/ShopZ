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

export async function getAllProductsService(data) {

    const { page, limit, category, search } = data;

    const skip = (page - 1) * limit;

    const filter = {
        isActive: true
    };

    // Category filtering
    if (typeof category === "string" && category.trim()) {
        filter.category = category.trim();
    }

    // Product search
    if (typeof search === "string" && search.trim()) {

        const safeSearch = search.trim()
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.name = {
            $regex: safeSearch,
            $options: "i"
        };
    }

    // Fetch products
    const products = await productModel.find(filter)
        .sort({ _id: -1 })
        .skip(skip)
        .limit(limit);

    // Count products
    const totalProducts = await productModel.countDocuments(filter);

    const totalPages = Math.ceil(totalProducts / limit);

    return {
        products,
        totalProducts,
        totalPages,
        currentPage: page,
        limit
    };
}