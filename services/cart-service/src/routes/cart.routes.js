import express from "express";
import { AddToCartController, getCartController } from "../controllers/CartController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const cartRouter = express.Router();

cartRouter.post("/add",authMiddleware,AddToCartController);
cartRouter.get("/",authMiddleware,getCartController);

export default cartRouter;
