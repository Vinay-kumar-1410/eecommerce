const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files for product images from frontend public directory
app.use("/images", express.static(path.join(__dirname, "../frontend/public/images")));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.get("/", (req, res) => {
    res.send("eeCommerce API Running...");
});

const startServer = async() => {
    try {

        await connectDB();

        await sequelize.sync();

        console.log("Database Synced");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server Running on Port 5000");
        });

    } catch (err) {
        console.log(err);
    }
};

startServer();