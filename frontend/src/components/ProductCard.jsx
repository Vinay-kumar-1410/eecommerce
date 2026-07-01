import React from "react";

function ProductCard({ product, addToCart }) {
    return (
        <div
            style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center"
            }}
        >
            <img
                src={product.image}
                alt={product.name}
                style={{
                    width: "200px",
                    height: "200px",
                    objectFit: "cover"
                }}
            />

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <h2>₹{product.price}</h2>

            <button
                onClick={() => addToCart(product)}
                style={{
                    background: "#0d6efd",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "5px"
                }}
            >
                Add To Cart
            </button>
        </div>
    );
}

export default ProductCard;