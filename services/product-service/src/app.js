import express from "express";
import productRouter from "./routes/product.routes";
const app = express();

app.use(express.json());

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ message: err.message });
});

app.use("/api/v1/product",productRouter);

export default app;
