import express from "express";
import morgan from "morgan";
import Router from "./routes/routes.js";
Router
const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.use("/",Router);

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ message: err.message });
});



export default app;
