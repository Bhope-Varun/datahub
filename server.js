const express = require("express");

const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());

// In-memory database
let blogPosts = [];

// Custom Logger Middleware
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();

    console.log(`[${req.method}] ${req.url} - ${time}`);

    next();
});

// GET All Posts
app.get("/posts", (req, res) => {
    res.json(blogPosts);
});

// GET Single Post
app.get("/posts/:id", (req, res) => {

    const post = blogPosts.find(
        p => p.id == req.params.id
    );

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);

});

// POST Create Post
app.post("/posts", (req, res) => {

    const post = req.body;

    blogPosts.push(post);

    res.status(201).json({
        message: "Post Created",
        data: post
    });

});

// PUT Update Post
app.put("/posts/:id", (req, res) => {

    const index = blogPosts.findIndex(
        p => p.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    blogPosts[index] = req.body;

    res.json({
        message: "Post Updated",
        data: blogPosts[index]
    });

});

// DELETE Post
app.delete("/posts/:id", (req, res) => {

    blogPosts = blogPosts.filter(
        p => p.id != req.params.id
    );

    res.json({
        message: "Post Deleted"
    });

});

// Mock Login
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username && password) {

        return res.json({
            token: "mock_jwt_token_123456789"
        });

    }

    res.status(400).json({
        message: "Username and Password required"
    });

});

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});