import React, { useState } from "react";
import API from "../api/api";

function Login({ setUser, setToken }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginHandler = async (e) => {

        e.preventDefault();

        try {

            const res = await API.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            setToken(res.data.token);
            setUser(res.data.user);

            alert("Login Successful");

        } catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }
    };

    return (

        <div style={{ width: "350px", margin: "80px auto" }}>

            <h2>Login</h2>

            <form onSubmit={loginHandler}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#0d6efd",
                        color: "white",
                        border: "none"
                    }}
                >
                    Login
                </button>

            </form>

        </div>

    );
}

export default Login;