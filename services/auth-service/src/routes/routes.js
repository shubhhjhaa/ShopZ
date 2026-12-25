import express from "express";
import { SendOtpController, SignUpController, loginController } from "../controllers/authController.js";

const Router = express.Router();

Router.post("/sendEmail",SendOtpController);
Router.post("/signup", SignUpController);
Router.post("/login", loginController);

export default Router;