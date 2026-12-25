import express from "express";
import { SendOtpController, SignUpController, loginController, refreshController, logoutController, logoutAllController } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const Router = express.Router();

Router.post("/sendEmail",SendOtpController);
Router.post("/signup", SignUpController);
Router.post("/login", loginController);
Router.post("/refresh", refreshController);
Router.post("/logout", logoutController);
Router.post("/logout-all", authMiddleware, logoutAllController);

export default Router;
