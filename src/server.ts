import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import TodoRouter from "./routes/todo.routes.js";
import ResRouter from "./routes/res.routes.js";
import ReqRouter from "./routes/req.routes.js"

dotenv.config({
    path: ".env"
});

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "Health Check OK" });
});

app.use("/api/todos", TodoRouter);
app.use("/api/res", ResRouter);
app.use("/api/req", ReqRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});