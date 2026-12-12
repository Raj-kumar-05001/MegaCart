
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import {
  ShoppingCart,
  Search,
  ShoppingBag,
  Package,
  X
} from "lucide-react";

import "../Pages/CSS/Products.css";

const getFirstProductImage = (productImage) => {
  const firstImage = Array.isArray(productImage) ? productImage[0] : productImage;
  return typeof firstImage === "string" ? firstImage : firstImage?.image || "";
};

const CART_STORAGE_KEY = "megacart-cart";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get("category") || "All");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartAddedProduct, setCartAddedProduct] = useState("");
  const [showCart, setShowCart] = useState(false);

  const [loadingPayment, setLoadingPayment] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API}/api/product/get-product`,
        {
          headers: {
            Authorization: localStorage.getItem("token")
          }
        }
      );

      if (!Array.isArray(res.data.data)) {
        throw new Error("Invalid product data received");
      }

      setProducts(res.data.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) =>
          typeof product.productCategory === "object"
            ? product.productCategory?.categoryName
            : product.productCategory
        )
        .filter(Boolean)
    )
  ];

  // Buy Now
  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setShowCart(true);
  };

  const handleAddToCart = (product) => {
    let cart = [];
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      cart = Array.isArray(savedCart) ? savedCart : [];
    } catch {
      cart = [];
    }

    const existingItem = cart.find((item) => item._id === product._id);
    const updatedCart = existingItem
      ? cart.map((item) => item._id === product._id
        ? { ...item, quantity: Number(item.quantity || 1) + 1 }
        : item)
      : [...cart, { ...product, quantity: 1 }];

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cart-change"));
    setCartAddedProduct(product._id);
    window.setTimeout(() => setCartAddedProduct(""), 1300);
  };

  // Close modal
  const handleCloseModal = () => {
    if (loadingPayment) return;

    setShowCart(false);
    setSelectedProduct(null);
  };

  // Customer input
  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Search and category filter
  const filteredProducts = products.filter((product) => {
    const name = product.productName?.toLowerCase() || "";

    const category =
      typeof product.productCategory === "object"
        ? product.productCategory?.categoryName
        : product.productCategory;

    return (
      name.includes(search.toLowerCase()) &&
      (selectedCategory === "All" ||
        category === selectedCategory)
    );
  });

  // Create order and open Razorpay
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!selectedProduct) {
      alert("Please select a product");
      return;
    }

    try {
      setLoadingPayment(true);

      // Send single product ID and customer details
      const orderData = {
        productId: selectedProduct._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address
      };

      // Create order in backend
      const res = await axios.post(
        `${import.meta.env.VITE_API}/api/order/create-order`,
        orderData,
        {
          headers: {
            Authorization: sessionStorage.getItem("token") || ""
          }
        }
      );

      console.log("Order Created:", res.data);

      if (!res.data.order?.id || !res.data.key) {
        throw new Error(
          res.data.message || "Invalid order response from server"
        );
      }

      // Razorpay options
      const options = {
        key: res.data.key,

        amount: res.data.order.amount,

        currency: res.data.order.currency || "INR",

        name: "My Store",

        description: selectedProduct.productName,

        order_id: res.data.order.id,

        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone
        },

        // Payment successful
        handler: async (response) => {
          try {
            console.log("Razorpay Response:", response);

            // Verify payment in backend
            const verifyRes = await axios.post(
              `${import.meta.env.VITE_API}/api/order/verify`,
              response,
              {
                headers: {
                  Authorization: localStorage.getItem("token")
                }
              }
            );

            console.log("Verification Response:", verifyRes.data);

            if (verifyRes.data.success) {
              alert("Payment successful!");

              setShowCart(false);
              setSelectedProduct(null);

              setCustomer({
                name: "",
                email: "",
                phone: "",
                address: ""
              });
            } else {
              alert(
                verifyRes.data.message ||
                "Payment verification failed"
              );
            }
          } catch (error) {
            console.log("Payment verification error:", error);

            alert(
              error.response?.data?.message ||
              "Unable to verify payment"
            );
          } finally {
            setLoadingPayment(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoadingPayment(false);
          }
        },

        theme: {
          color: "#2563eb"
        }
      };

      // Check Razorpay availability
      if (!window.Razorpay) {
        throw new Error(
          "Razorpay Checkout is not available"
        );
      }

      // Open Razorpay
      const payment = new window.Razorpay(options);

      // Payment failed
      payment.on("payment.failed", (response) => {
        console.log("Payment Failed:", response.error);

        alert(
          response.error.description || "Payment failed"
        );

        setLoadingPayment(false);
      });

      payment.open();

    } catch (error) {
      console.log("Order Error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong"
      );

      setLoadingPayment(false);
    }
  };

  return (
    <div className="products-page">

      {/* Header */}
      <div className="products-header">
        <div>
          <h1>Explore Products</h1>
          <p>
            Find your favourite products at the best prices.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="products-toolbar">

        <div className="product-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

      </div>

      {/* Product Information */}
      <div className="products-info">
        <h2>All Products</h2>

        <span>
          {filteredProducts.length} Products Found
        </span>
      </div>

      {/* Products */}
      {loading ? (
        <div className="products-message">
          <div className="loader"></div>
          <p>Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="products-message">
          <Package size={45} />

          <h3>No Products Found</h3>

          <p>Try searching for another product.</p>
        </div>
      ) : (
        <div className="products-grid">

          {filteredProducts.map((product) => {
            const image = getFirstProductImage(product.productImage);

            return (
              <div
                className="product-card"
                key={product._id}
              >

                {/* Product Image */}
                <div className="product-image">
                  <img
                    src={
                      image ||
                      "https://placehold.co/400x400?text=No+Image"
                    }
                    alt={product.productName}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/400x400?text=No+Image";
                    }}
                  />
                </div>

                {/* Product Details */}
                <div className="product-details">

                  <span className="product-category">
                    {typeof product.productCategory === "object"
                      ? product.productCategory?.categoryName
                      : product.productCategory || "General"}
                  </span>

                  <h3>{product.productName}</h3>

                  <p className="product-description">
                    {product.productDescription}
                  </p>

                  {/* Price */}
                  <div className="product-pricing">
                    <span className="current-price">
                      ₹
                      {Number(
                        product.price || 0
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Buy Now */}
                  <div className="store-product-actions">
                    <button
                      className="add-cart-btn"
                      onClick={() => handleBuyNow(product)}
                    >
                      <ShoppingBag size={17} />
                      Buy Now
                    </button>
                    <button
                      type="button"
                      className="store-add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart size={16} />
                      {cartAddedProduct === product._id ? "Added" : "Add to Cart"}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      )}

      {/* CUSTOMER DETAILS MODAL */}
      {showCart && selectedProduct && (
        <div
          className="cart-modal-overlay"
          onClick={handleCloseModal}
        >
          <div
            className="cart-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="cart-modal-header">
              <div>
                <h2>Complete Your Order</h2>

                <p>
                  Enter your details and proceed to payment.
                </p>
              </div>

              <button
                type="button"
                className="cart-modal-close"
                onClick={handleCloseModal}
                disabled={loadingPayment}
              >
                <X size={23} />
              </button>
            </div>

            <div className="cart-modal-body">

              {/* Selected Product */}
              <div className="modal-cart-items">

                <h3>Product Details</h3>

                <div className="modal-cart-item">

                  <img
                    src={getFirstProductImage(selectedProduct.productImage) || "https://placehold.co/100x100"}
                    alt={selectedProduct.productName}
                  />

                  <div className="modal-item-details">
                    <h4>
                      {selectedProduct.productName}
                    </h4>

                    <p>Quantity: 1</p>
                  </div>

                  <strong>
                    ₹
                    {Number(
                      selectedProduct.price || 0
                    ).toLocaleString("en-IN")}
                  </strong>

                </div>

                {/* Total */}
                <div className="modal-total">
                  <span>Total Amount</span>

                  <strong>
                    ₹
                    {Number(
                      selectedProduct.price || 0
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>

              </div>

              {/* Customer Form */}
              <form
                className="customer-form"
                onSubmit={handlePlaceOrder}
              >

                <h3>Customer Details</h3>

                {/* Name */}
                <div className="customer-form-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={customer.name}
                    onChange={handleCustomerChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="customer-form-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={customer.email}
                    onChange={handleCustomerChange}
                    required
                  />
                </div>

                {/* Phone */}
                <div className="customer-form-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter 10 digit phone number"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    pattern="[6-9][0-9]{9}"
                    maxLength="10"
                    required
                  />
                </div>

                {/* Address */}
                <div className="customer-form-group">
                  <label>Delivery Address</label>

                  <textarea
                    name="address"
                    placeholder="Enter your complete delivery address"
                    value={customer.address}
                    onChange={handleCustomerChange}
                    rows="3"
                    required
                  />
                </div>

                {/* Pay Button */}
                <button
                  type="submit"
                  className="place-order-btn"
                  disabled={loadingPayment}
                >
                  <ShoppingBag size={18} />

                  {loadingPayment
                    ? "Processing..."
                    : `Pay ₹${Number(
                        selectedProduct.price || 0
                      ).toLocaleString("en-IN")}`}
                </button>

              </form>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Products;
