import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Cart from "./components/Cart";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";

function App() {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );

    const [showRegister, setShowRegister] = useState(false);

    const [showOrders, setShowOrders] = useState(false);

    const [cart, setCart] = useState([]);

    const addToCart = (product) => {

        const exist = cart.find(item => item.id === product.id);

        if (exist) {

            setCart(
                cart.map(item =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            );

        } else {

            setCart([
                ...cart,
                {
                    ...product,
                    qty: 1
                }
            ]);

        }

    };

    const logout = () => {

        localStorage.clear();

        setUser(null);

        setToken("");

        setCart([]);

        setShowOrders(false);

    };

    return (

        <div>

            <Navbar
                user={user}
                cartCount={cart.length}
                logout={logout}
            />

            {!token ? (

                <div>

                    <div
                        style={{
                            textAlign: "center",
                            marginTop: "20px"
                        }}
                    >

                        <button
                            onClick={() => setShowRegister(false)}
                            style={{
                                marginRight: "20px",
                                padding: "10px 20px"
                            }}
                        >
                            Login
                        </button>

                        <button
                            onClick={() => setShowRegister(true)}
                            style={{
                                padding: "10px 20px"
                            }}
                        >
                            Register
                        </button>

                    </div>

                    {showRegister ? (

                        <Register />

                    ) : (

                        <Login
                            setUser={setUser}
                            setToken={setToken}
                        />

                    )}

                </div>

            ) : (

                <div>

                    <div
                        style={{
                            textAlign: "center",
                            marginTop: "20px"
                        }}
                    >

                        <button
                            onClick={() => setShowOrders(false)}
                            style={{
                                marginRight: "20px",
                                padding: "10px 20px"
                            }}
                        >
                            🏠 Home
                        </button>

                        <button
                            onClick={() => setShowOrders(true)}
                            style={{
                                padding: "10px 20px"
                            }}
                        >
                            📦 My Orders
                        </button>

                    </div>

                    {showOrders ? (

                        <Orders />

                    ) : (

                        <>
                            <Home addToCart={addToCart} />

                            <div
                                style={{
                                    width: "350px",
                                    margin: "30px auto"
                                }}
                            >
                                <Cart
                                    cart={cart}
                                    setCart={setCart}
                                />
                            </div>
                        </>

                    )}

                </div>

            )}

        </div>

    );

}

export default App;