import { Router } from "express";

const router = Router();

/**
 * req.params
 * Used to get route parameters from URL
 * Example: /api/req/params/123
 */
router.get("/params/:id", (req, res) => {
   const { id } = req.params;
    return res.json({
        message: "Params fetched successfully",
        id
    });
});

/**
 * req.query
 * Used to get query parameters
 * Example: /api/req/query?name=john&age=25
 */
router.get("/query", (req, res) => {
    const { name, age } = req.query;
    return res.json({
        message: "Query fetched successfully",
        name,
        age
    });
});

/**
 * req.headers
 * Used to access request headers
 */
router.get("/headers", (req, res) => {
    const headers = req.headers;
    res.json({
        message: "Request headers",
        headers,
    });
});

/**
 * req.body
 * Used to get data sent in request body
 * Requires express.json() middleware
 */
router.post("/body", (req, res) => {
    const body = req.body;
    res.json({
        message: "Request body",
        body,
    });
});

/**
 * req.get()
 * Get a specific request header
 */
router.get("/get-header", (req, res) => {
    const contentType = req.get("Content-Type");
    res.json({
        message: "Specific header",
        contentType,
    });
});


/**
 * req.url => Returns request URL (URL relative to the mounted router).
 * req.baseUrl => Returns the base URL (Base path where the router is mounted.)
 * req.originalUrl => Returns the original URL (The original URL string that was requested.)
 */
router.get("/url", (req, res) => {
    res.json({
        url: req.url,
        baseUrl: req.baseUrl,
        originalUrl: req.originalUrl,
    });
});

/**
 * req.path
 * Returns the path part of URL. (Without query string)
 */
router.get("/path", (req, res) => {
    res.json({
        path: req.path,
    });
});

export default router;
