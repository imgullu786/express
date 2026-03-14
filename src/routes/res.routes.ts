import { Router } from "express";
import path from "path";

const router = Router();

/**
 * res.status()
 * Sets HTTP status code before sending response.
 */
router.get("/status/404", (req, res) => {
    res.status(404).send("Not Found");
});

router.get("/status/500", (req, res) => {
    res.status(500).send("Internal Server Error");
});

router.get("/status/200", (req, res) => {
    res.status(200).send("OK");
});

router.get("/status/201", (req, res) => {
    res.status(201).send("Created");
});

/**
 * res.send()
 * Sends a basic response to the client.
 * Express automatically detects the content type.
 */
router.get("/send", (req, res) => {
    res.send("Hello World");
});

/**
 * res.json()
 * Sends a JSON response.
 * Sets Content-Type: application/json automatically.
 */
router.get("/json", (req, res) => {
    res.json({
        name: "John Doe",
        age: 30,
    });
});

/**
 * res.redirect()
 * Redirects the client to another URL.
 */
router.get("/redirect", (req, res) => {
    res.redirect("https://www.google.com");
});

/**
 * res.download()
 * Forces the browser to download the file.
 * Useful for documents, PDFs, CSV exports etc.
 */
router.get("/download", (req, res) => {
    res.download("package.json");
});

/**
 * res.sendFile()
 * Sends a file to the client.
 * Requires an absolute path.
 */
router.get("/sendfile", (req, res) => {
    res.sendFile(path.resolve("package.json"));
});

/**
 * res.cookie()
 * Sets a cookie in the client's browser.
 */
router.get("/cookie", (req, res) => {
    res.cookie("name", "John Doe");
    res.send("Cookie set");
});

/**
 * res.clearCookie()
 * Clears a cookie from the browser.
 */
router.get("/clear-cookie", (req, res) => {
    res.clearCookie("name");
    res.send("Cookie cleared");
});

/**
 * req.cookies (using cookie-parser)
 * req.headers.cookie (return cookies as string)
 * Gets a cookie from the browser.
 */
router.get("/get-cookie", (req, res) => {
    // without cookie-parser
    const cookie1 = req.headers.cookie;
    // using cookie-parser
    const cookie2 = req.cookies;
    res.send({
        cookie1: cookie1,
        cookie2: cookie2
    });
})
/**
 * res.set()
 * Sets a custom response header.
 */
router.get("/set-header", (req, res) => {
    res.set("Content-Type", "text/plain");
    res.send("Header set");
});

/**
 * res.get()
 * Gets the value from response header.
 */
router.get("/get-header", (req, res) => {
    res.get("Content-Type");
    res.send("Header retrieved");
});

export default router;
