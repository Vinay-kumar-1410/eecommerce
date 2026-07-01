const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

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