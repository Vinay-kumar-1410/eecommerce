import React from "react";
import API from "../api/api";

function Cart({ cart, setCart }) {

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const checkout = async () => {

        if (cart.length === 0) {
            alert("Cart is Empty");
            return;
        }

        try {

            const token = localStorage.getItem("token");

            await API.post(
                "/orders",
                {
                    totalPrice: total,
                    items: cart
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("🎉 Order Placed Successfully");

            setCart([]);

        } catch (err) {

            alert(err.response?.data?.message || "Checkout Failed");

        }

    };

    return (

        <div
            style={{
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "10px"
            }}
        >

            <h2>Shopping Cart</h2>

            {cart.length === 0 ? (

                <p>Your Cart is Empty</p>

            ) : (

                cart.map(item => (

                    <div
                        key={item.id}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "10px"
                        }}
                    >

                        <span>{item.name}</span>

                        <span>
                            {item.qty} × ₹{item.price}
                        </span>

                    </div>

                ))

            )}

            <hr />

            <h3>Total : ₹{total}</h3>

            <button
                onClick={checkout}
                style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "20px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
            >
                Checkout
            </button>

        </div>

    );
}

export default Cart;