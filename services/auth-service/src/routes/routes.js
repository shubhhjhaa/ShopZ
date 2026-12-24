import express from "express";
import { SendOtpController} from "../controllers/authController.js";

const Router = express.Router();

Router.post("/sendEmail",SendOtpController);

export default Router;