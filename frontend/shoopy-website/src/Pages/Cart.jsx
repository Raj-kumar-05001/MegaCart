import { useEffect, useState } from "react";
import { ArrowRight, Minus, PackageOpen, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import AccountNavigation from "../Components/AccountNavigation";
import "./CSS/Cart.css";

const CART_KEY = "megacart-cart";

const readCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
};

const getFirstImage = (product) => {
  const image = Array.isArray(product?.productImage) ? product.productImage[0] : null;
  return typeof image === "string" ? image : image?.image || "";
};

const Cart = () => {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    const refreshCart = () => setItems(readCart());
    window.addEventListener("cart-change", refreshCart);
    window.addEventListener("storage", refreshCart);
    return () => {
      window.removeEventListener("cart-change", refreshCart);
      window.removeEventListener("storage", refreshCart);
    };
  }, []);

  const saveItems = (updatedItems) => {
    setItems(updatedItems);
    localStorage.setItem(CART_KEY, JSON.stringify(updatedItems));
    window.dispatchEvent(new Event("cart-change"));
  };

  const changeQuantity = (productId, delta) => {
    saveItems(items.map((item) => item._id === productId
      ? { ...item, quantity: Math.max(1, Number(item.quantity || 1) + delta) }
      : item));
  };

  const removeItem = (productId) => saveItems(items.filter((item) => item._id !== productId));
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);

  return (
    <main className="account-cart-page">
      <div className="account-cart-wrap">
        <AccountNavigation active="cart" />
        <header className="account-cart-heading">
          <div className="cart-heading-icon"><ShoppingCart size={22} /></div>
          <div><span>YOUR MEGACART ACCOUNT</span><h1>Shopping cart</h1><p>Review the products you’ve saved before you continue shopping.</p></div>
        </header>

        {items.length === 0 ? (
          <section className="account-cart-empty">
            <span><PackageOpen size={32} /></span>
            <h2>Your cart is waiting for something good</h2>
            <p>Add products from the product page and they’ll appear here.</p>
            <Link to="/products">Browse products <ArrowRight size={16} /></Link>
          </section>
        ) : (
          <div className="account-cart-layout">
            <section className="account-cart-items" aria-label="Items in your cart">
              <div className="account-cart-list-heading"><h2>Your items</h2><span>{itemCount} {itemCount === 1 ? "item" : "items"}</span></div>
              {items.map((item) => {
                const image = getFirstImage(item);
                return (
                  <article className="account-cart-item" key={item._id}>
                    <div className="account-cart-item-image">
                      {image ? <img src={image} alt={item.productName} /> : <ShoppingCart size={24} />}
                    </div>
                    <div className="account-cart-item-details">
                      <span>{item.productCategory?.categoryName || item.productCategory || "MegaCart find"}</span>
                      <h3>{item.productName}</h3>
                      <p>{item.productDescription || "A great find for your everyday."}</p>
                      <button type="button" className="account-cart-remove" onClick={() => removeItem(item._id)}><Trash2 size={14} /> Remove</button>
                    </div>
                    <div className="account-cart-item-controls">
                      <strong>₹{Number(item.price || 0).toLocaleString("en-IN")}</strong>
                      <div className="cart-quantity-control" aria-label={`Quantity for ${item.productName}`}>
                        <button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(item._id, -1)}><Minus size={14} /></button>
                        <span>{Number(item.quantity || 1)}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(item._id, 1)}><Plus size={14} /></button>
                      </div>
                    </div>
                  </article>
                );
              })}
              <Link className="account-cart-continue" to="/products">← Continue shopping</Link>
            </section>

            <aside className="account-cart-summary">
              <span className="cart-summary-kicker">ORDER SUMMARY</span>
              <h2>Cart totals</h2>
              <div><span>Items</span><strong>{itemCount}</strong></div>
              <div><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
              <div><span>Delivery</span><strong className="cart-delivery-note">Calculated at checkout</strong></div>
              <div className="cart-summary-total"><span>Estimated total</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
              <p>Taxes and delivery charges, if applicable, are confirmed when you place an order.</p>
              <Link to="/products" className="cart-summary-button">Continue to products <ArrowRight size={16} /></Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default Cart;
