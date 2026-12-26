import { CreateProductController, getAllProductsController } from "../controllers/product.controller.js";

import express from "express";
import { getProductByID } from "../services/product.service.js";

const productRouter = express.Router();

productRouter.post("/createProduct",CreateProductController);
productRouter.get("/Products",getAllProductsController);
productRouter.get("/products/:id",getProductByID)

export default productRouter;
