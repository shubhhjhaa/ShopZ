import express from "express";
import { SendMailController } from "../controllers/mail.Controller.js";

const Router = express.Router();

Router.post("/send-mail",SendMailController);

export default Router;
