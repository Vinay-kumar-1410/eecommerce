import React from "react";

function Navbar({ user, cartCount, logout }) {
    return (
        <nav
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 30px",
                background: "#0d6efd",
                color: "white"
            }}
        >
            <h2>🛒 eeCommerce</h2>

            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                <h4>Cart ({cartCount})</h4>

                {user ? (
                    <>
                        <span>{user.name}</span>

                        <button
                            onClick={logout}
                            style={{
                                padding: "8px 15px",
                                border: "none",
                                cursor: "pointer",
                                borderRadius: "5px"
                            }}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <span>Guest</span>
                )}
            </div>
        </nav>
    );
}

export default Navbar;