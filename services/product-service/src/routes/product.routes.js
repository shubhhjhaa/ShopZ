import { productController } from "../controllers/product.controller.js";

import express from "express";

const productRouter = express.Router();

productRouter.post("/createProduct".productController);

export default productRouter;
