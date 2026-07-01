import React, { useEffect, useState } from "react";
import API from "../api/api";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {

    const [products, setProducts] = useState([]);

    useEffect(() => {

        getProducts();

    }, []);

    const getProducts = async () => {

        try {

            const res = await API.get("/products");

            setProducts(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "20px",
                padding: "20px"
            }}
        >

            {products.map((product) => (

                <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                />

            ))}

        </div>

    );
}

export default Home;