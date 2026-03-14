import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({ message: "Todo GET route" });
});

router.post("/", (req, res) => {
    res.status(200).json({ message: "Todo POST route" });
});

export default router;