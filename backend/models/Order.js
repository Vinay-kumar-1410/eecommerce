const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Order = sequelize.define("Order", {

    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    totalPrice: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    items: {
        type: DataTypes.JSON,
        allowNull: false
    },

    status: {
        type: DataTypes.STRING,
        defaultValue: "Pending"
    }

});

module.exports = Order;