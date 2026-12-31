import express from "express";
import morgan from "morgan";
import cartRouter from "./routes/cart.routes.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/cart",cartRouter);

// error handler hamesha routes k baad
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ message: err.message });
});

export default app;
