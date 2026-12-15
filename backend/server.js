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

const products = [
    { id: 1, name: "Wireless Headphones", price: 1499, category: "Electronics" },
    { id: 2, name: "Smart Watch", price: 1999, category: "Electronics" },
    { id: 3, name: "Casual T-Shirt", price: 599, category: "Fashion" },
    { id: 4, name: "Backpack", price: 899, category: "Accessories" }
];

app.get("/api/products", (req, res) => {
    res.json(products);
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`ShopEase server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });
