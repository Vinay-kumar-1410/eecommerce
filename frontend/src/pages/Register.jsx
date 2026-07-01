import React, { useState } from "react";
import API from "../api/api";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const registerHandler = async (e) => {

        e.preventDefault();

        try {

            await API.post("/auth/register", {
                name,
                email,
                password,
            });

            alert("Registration Successful");

        } catch (err) {

            alert(err.response?.data?.message || "Registration Failed");

        }
    };

    return (

        <div style={{ width: "350px", margin: "80px auto" }}>

            <h2>Register</h2>

            <form onSubmit={registerHandler}>

                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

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
                        background: "green",
                        color: "white",
                        border: "none"
                    }}
                >
                    Register
                </button>

            </form>

        </div>

    );
}

export default Register;