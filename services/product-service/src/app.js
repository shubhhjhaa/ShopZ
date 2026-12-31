import express from "express";
import productRouter from "./routes/product.routes.js";
const app = express();

app.use(express.json());

app.use("/api/v1/product",productRouter);

// error handler hamesha routes k baad
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ message: err.message });
});

export default app;
