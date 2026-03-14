import express from "express";
import dotenv from "dotenv";

import TodoRouter from "./routes/todo.routes.js";

dotenv.config({
    path: ".env"
}
);

const app = express();

// Middleware
app.use(express.json());

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "Health Check OK" });
});

app.use("/api/todos", TodoRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});