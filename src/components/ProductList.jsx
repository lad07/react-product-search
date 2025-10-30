import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

const ProductList = () => {
    const [productList, setProductList] = useState([]);
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProducts("");
    }, []);

    useEffect(() => {
        const delay = setTimeout(() => {
            if (search.trim() !== "") {
                fetchProducts(search);
            } else {
                fetchProducts("");
            }
        }, 500);

        return () => clearTimeout(delay);
    }, [search]);

    const fetchProducts = async (query) => {
        try {
            setLoading(true);
            setError("");
            const url = query
                ? `https://dummyjson.com/products/search?q=${query}`
                : `https://dummyjson.com/products`;
            const response = await fetch(url);

            if (response.ok) {
                const data = await response.json();
                const products = data.products || [];
                if (products.length > 0) {
                    setProductList(products);
                } else {
                    setProductList([]);
                }
            } else {
                setError("Error fetching products.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleAddRemoveCart = (product) => {
        const exists = cart.some((item) => item.id === product.id);
        if (exists) {
            setCart(cart.filter((item) => item.id !== product.id));
        } else {
            setCart([...cart, product]);
        }
    };

    const isInCart = (id) => cart.some((item) => item.id === id);

    return (
        <div>
            <h1>Product List</h1>


            <div style={styles.searchContainer}>
                <input
                    type="text"
                    placeholder="Search product here..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.search}
                />
                {loading && <div className="loader"></div>}
            </div>

            {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}


            <div style={styles.grid}>
                {productList.length > 0 ? (
                    productList.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isInCart={isInCart(product.id)}
                            handleAddRemoveCart={handleAddRemoveCart}
                        />
                    ))
                ) : (
                    !loading && <p style={{ textAlign: "center" }}>No products found</p>
                )}
            </div>
        </div>
    );
};

export default ProductList;


const styles = {
    search: {
        width: "250px",
        padding: "10px",
        margin: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
    },
    searchContainer: {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        marginBottom: "20px",
    },
    cartBox: {
        marginTop: "30px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        background: "#f9f9f9",
    },
};

