const Order = require("../models/Order");

const createOrder = async(req, res) => {

    try {

        const { totalPrice, items } = req.body;

        const order = await Order.create({

            userId: req.user.id,

            totalPrice,

            items,

            status: "Pending"

        });

        res.status(201).json({
            message: "Order Placed Successfully",
            order
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

const getMyOrders = async(req, res) => {

    try {

        const orders = await Order.findAll({

            where: {
                userId: req.user.id
            },

            order: [
                ["createdAt", "DESC"]
            ]

        });

        res.json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createOrder,
    getMyOrders
};