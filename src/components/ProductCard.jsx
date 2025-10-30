import React from 'react'

const ProductCard = ({ product, isInCart, handleAddRemoveCart }) => {
    return (
        <div style={styles.card}>
            <img src={product.images[0]} alt="product image" style={{ width: "250px" }} />
            <h4>{product?.title}</h4>
            <p>Price : {product.price} </p>
            <button style={{
                ...styles.button,
                backgroundColor: isInCart ? "#ff5c5c" : "#4CAF50",
            }}
                onClick={() => handleAddRemoveCart(product)}
            >
                {isInCart ? "Remove" : "Add to Cart"}
            </button>
        </div>
    )
}


const styles = {
    card: {
        border: "1px solid #ccc",
        backgroundColor: "#fafafa",
        padding: "15px",
        boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
        borderRadius: "7px",
    },
    button: {
        border: "none",
        padding: "8px 12px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
        marginTop: "5px",
        color: "#fff",
    },
}

export default ProductCard