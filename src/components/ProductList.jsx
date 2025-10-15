import React, { useState } from "react";
import ProductPopup from "./ProductPopup";

const ProductList = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { 
      id: 1, 
      name: "The Great Gatsby", 
      description: "A classic novel by F. Scott Fitzgerald.", 
      price: 150, 
      image: "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg" 
    },
    { 
      id: 2, 
      name: "Harry Potter", 
      description: "Fantasy novel by J.K. Rowling.", 
      price: 250, 
      image: "https://images-na.ssl-images-amazon.com/images/I/81YOuOGFCJL.jpg" 
    },
    { 
      id: 3, 
      name: "Atomic Habits", 
      description: "Self-help book by James Clear.", 
      price: 300, 
      image: "https://images-na.ssl-images-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg" 
    },
  ];

  return (
    <div>
      <h1>Book Store</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <button onClick={() => setSelectedProduct(product)}>View</button>
          </div>
        ))}
      </div>

      <ProductPopup product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default ProductList;
