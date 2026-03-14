import express from "express";
import dotenv from "dotenv";

dotenv.config({
    path: ".env"
}
);

const app = express();

// Middleware
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});