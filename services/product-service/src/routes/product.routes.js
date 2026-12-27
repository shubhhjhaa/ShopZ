import { CreateProductController, deleteProductController, getAllProductsController, updateProductController } from "../controllers/product.controller.js";

import express from "express";
import { getProductByID } from "../services/product.service.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { SellerMiddleware } from "../middlewares/seller.middleware.js";

const productRouter = express.Router();

productRouter.post("/createProduct",CreateProductController,authMiddleware,SellerMiddleware);
productRouter.get("/Products",getAllProductsController);
productRouter.get("/products/:id",getProductByID)
productRouter.patch("/products/:id",updateProductController,authMiddleware,SellerMiddleware);
productRouter.delete("/products/:id",deleteProductController,authMiddleware,SellerMiddleware);


export default productRouter;
