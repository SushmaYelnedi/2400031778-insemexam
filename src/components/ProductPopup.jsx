import React from "react";

const ProductPopup = ({ product, onClose }) => {
  if (!product) return null;

  const handlePurchase = () => {
    alert(`You purchased "${product.name}" for $${product.price}!`);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: "200px", height: "200px", objectFit: "cover", marginBottom: "10px" }}
        />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
        <div className="popup-buttons">
          <button onClick={handlePurchase} className="purchase-btn">Purchase</button>
          <button onClick={onClose} className="close-btn">Close</button>
        </div>
      </div>
    </div>
  );
};

export default ProductPopup;
