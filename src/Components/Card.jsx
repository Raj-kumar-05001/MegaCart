
import React, { useState } from "react";
import {
  ShoppingCart,
  Heart,
  ChevronLeft,
  ChevronRight,
  Eye,
  Check
} from "lucide-react";

import "./CSS/Card.css";

const Card = ({ onAddToCart }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [added, setAdded] = useState(false);

  const product = {
    id: 1,
    name: "Nike Air Max Running Shoes",
    category: "Footwear",
    description: "Premium quality running shoes with comfortable design and lightweight material.",
    price: 2999,
    mrp: 4999,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    ]
  };

  const images = product.images;

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="modern-product-card">

      <div className="modern-product-image">

        <span className="product-discount-badge">
          {discount}% OFF
        </span>

        <button
          className={`product-wishlist ${isFavorite ? "liked" : ""}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <Heart
            size={19}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>

        <div className="main-product-image">
          {images.length > 0 ? (
            <img
              src={images[currentImage]}
              alt={product.name}
            />
          ) : (
            <div className="product-image-placeholder">
              <Eye size={35} />
              <span>No Image Available</span>
            </div>
          )}
        </div>

        {images.length > 1 && (
          <>
            <button
              className="main-image-arrow left"
              onClick={prevImage}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              className="main-image-arrow right"
              onClick={nextImage}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <div className="product-thumbnail-list">
          {images.map((img, index) => (
            <button
              key={index}
              className={`product-thumbnail ${
                currentImage === index ? "selected" : ""
              }`}
              onClick={() => setCurrentImage(index)}
            >
              <img src={img} alt={`Product ${index + 1}`} />
            </button>
          ))}
        </div>

      </div>

      <div className="modern-product-details">

        <span className="product-category-label">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="modern-product-description">
          {product.description}
        </p>

        <div className="modern-product-pricing">

          <div className="price-information">
            <span className="current-product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <span className="old-product-price">
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          </div>

          <span className="product-save-label">
            Save {discount}%
          </span>

        </div>

        <button
          className={`modern-add-cart ${added ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          <span>{added ? "Added to Cart" : "Add to Cart"}</span>
        </button>

      </div>
    </div>
  );
};

export default Card;
