import React, { useEffect, useState } from "react";
import API from "../api/api";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {

            const token = localStorage.getItem("token");

            const res = await API.get("/orders", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setOrders(res.data);

        } catch (err) {
            console.log(err);
        }
    };

    return (

        <div style={{ width: "80%", margin: "30px auto" }}>

            <h2>📦 My Orders</h2>

            {orders.length === 0 ? (

                <h3>No Orders Found</h3>

            ) : (

                orders.map(order => (

                    <div
                        key={order.id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "20px",
                            marginBottom: "20px",
                            borderRadius: "10px"
                        }}
                    >

                        <h3>Order # {order.id}</h3>

                        <p>
                            <b>Status :</b> {order.status}
                        </p>

                        <p>
                            <b>Total :</b> ₹{order.totalPrice}
                        </p>

                        <p>
                            <b>Date :</b>{" "}
                            {new Date(order.createdAt).toLocaleString()}
                        </p>

                        <h4>Items</h4>

                        {order.items.map((item, index) => (

                            <div key={index}>

                                {item.name} × {item.qty}

                            </div>

                        ))}

                    </div>

                ))

            )}

        </div>

    );

}

export default Orders;