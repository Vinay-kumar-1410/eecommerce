const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// Get all products
router.get("/", async(req, res) => {
    try {
        const products = await Product.findAll();

        console.log("Products found:", products.length);

        res.status(200).json(products);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
});

// Add Product
router.post("/", async(req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            message: "Product Added Successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;