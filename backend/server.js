
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        category: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

const starterProducts = [
    { name: "Wireless Headphones", price: 1499, category: "Electronics" },
    { name: "Smart Watch", price: 1999, category: "Electronics" },
    { name: "Casual T-Shirt", price: 599, category: "Fashion" },
    { name: "Backpack", price: 899, category: "Accessories" }
];

app.get("/api/health", (req, res) => {
    res.json({ message: "ShopEase API is running!" });
});

app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Unable to fetch products" });
    }
});

app.post("/api/products", async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
});

app.put("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.delete("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
});

async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing in backend/.env");
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected Successfully!");

        const count = await Product.countDocuments();

        if (count === 0) {
            await Product.insertMany(starterProducts);
            console.log("Starter products added successfully!");
        }

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`ShopEase server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup error:", error.message);
    }
}

startServer();
