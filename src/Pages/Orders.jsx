import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight, ClipboardList, MapPin, PackageCheck, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AccountNavigation from "../Components/AccountNavigation";
import "./CSS/Orders.css";

const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";

const getFirstImage = (product) => {
  const image = Array.isArray(product?.productImage) ? product.productImage[0] : null;
  return typeof image === "string" ? image : image?.image || "";
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date));
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    let active = true;
    axios.get(`${apiUrl}/api/order/my-orders`, { headers: { Authorization: token } })
      .then((response) => {
        if (active) setOrders(Array.isArray(response.data.data) ? response.data.data : []);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || "We couldn’t load your orders. Please try again.");
          if (requestError.response?.status === 401) navigate("/login", { replace: true });
        }
      })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [navigate, token]);

  return (
    <main className="account-orders-page">
      <div className="account-orders-wrap">
        <AccountNavigation active="orders" />
        <header className="account-orders-heading">
          <div className="orders-heading-icon"><ClipboardList size={22} /></div>
          <div><span>YOUR MEGACART ACCOUNT</span><h1>My orders</h1><p>Track your purchases and check payment status.</p></div>
        </header>

        {loading ? (
          <div className="account-orders-state"><span className="account-orders-loader" /><p>Loading your orders…</p></div>
        ) : error ? (
          <div className="account-orders-state account-orders-error" role="alert">{error}</div>
        ) : orders.length === 0 ? (
          <section className="account-orders-empty">
            <span><ShoppingBag size={31} /></span>
            <h2>No orders yet</h2>
            <p>When you place an order, its details and payment status will show up here.</p>
            <Link to="/products">Explore products <ArrowRight size={16} /></Link>
          </section>
        ) : (
          <section className="account-orders-list" aria-label="Your orders">
            {orders.map((order) => {
              const product = order.product;
              const image = getFirstImage(product);
              const isPaid = order.status === "paid";
              return (
                <article className="account-order-card" key={order._id}>
                  <header className="account-order-topline">
                    <div><span>ORDER PLACED</span><strong>{formatDate(order.createdAt)}</strong></div>
                    <div><span>ORDER NUMBER</span><strong>#{order._id.slice(-8).toUpperCase()}</strong></div>
                    <span className={`account-order-status ${isPaid ? "paid" : "pending"}`}><i />{isPaid ? "Paid" : "Payment pending"}</span>
                  </header>
                  <div className="account-order-main">
                    <div className="account-order-product-image">
                      {image ? <img src={image} alt={product?.productName || "Ordered product"} /> : <ShoppingBag size={25} />}
                    </div>
                    <div className="account-order-product-info">
                      <span>Order item</span>
                      <h2>{product?.productName || "Product information unavailable"}</h2>
                      {product?.productDescription && <p>{product.productDescription}</p>}
                    </div>
                    <div className="account-order-total"><span>Total</span><strong>₹{Number(order.amount || 0).toLocaleString("en-IN")}</strong></div>
                  </div>
                  <footer className="account-order-footer">
                    <div><PackageCheck size={17} /><span>{isPaid ? "Payment complete" : "Complete payment to confirm your order"}</span></div>
                    {order.address && <div><MapPin size={16} /><span>{order.address}</span></div>}
                    <Link to="/products">Shop more <ArrowRight size={15} /></Link>
                  </footer>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
};

export default Orders;
