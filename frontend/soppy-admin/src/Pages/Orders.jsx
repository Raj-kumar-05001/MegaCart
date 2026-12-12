import { useEffect, useState } from "react";
import axios from "axios";
import { ClipboardList, Mail, MapPin, Phone, RefreshCw, ShoppingBag } from "lucide-react";
import DashboardLayout from "../Components/DashboardLayout";
import "./Orders.css";

const apiUrl = import.meta.env.VITE_API || "http://localhost:4000";

const getFirstImage = (product) => {
  const firstImage = Array.isArray(product?.productImage) ? product.productImage[0] : null;
  return typeof firstImage === "string" ? firstImage : firstImage?.image || "";
};

const formatDate = (value) => {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${apiUrl}/api/order/admin/all`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setOrders(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/login";
      return;
    }
    fetchOrders();
  }, []);

  const paidCount = orders.filter((order) => order.status === "paid").length;
  const pendingCount = orders.filter((order) => order.status !== "paid").length;

  return (
    <DashboardLayout>
      <div className="admin-orders-page">
        <header className="admin-orders-header">
          <div>
            <span className="orders-kicker">Store activity</span>
            <h1>Orders</h1>
            <p>Orders placed through the storefront, including payment status and customer details.</p>
          </div>
          <button type="button" className="orders-refresh-button" onClick={fetchOrders} disabled={loading}>
            <RefreshCw size={17} className={loading ? "orders-spin" : ""} /> Refresh
          </button>
        </header>

        <div className="orders-stats">
          <article><span className="orders-stat-icon"><ClipboardList size={20} /></span><div><small>Total orders</small><strong>{orders.length}</strong></div></article>
          <article><span className="orders-stat-icon paid"><ShoppingBag size={20} /></span><div><small>Paid</small><strong>{paidCount}</strong></div></article>
          <article><span className="orders-stat-icon pending"><RefreshCw size={20} /></span><div><small>Pending payment</small><strong>{pendingCount}</strong></div></article>
        </div>

        <section className="orders-list-panel">
          <div className="orders-list-heading"><div><h2>Recent orders</h2><p>Newest orders appear first.</p></div><span>{orders.length} total</span></div>
          {loading ? (
            <div className="orders-empty">Loading orders…</div>
          ) : error ? (
            <div className="orders-empty orders-error" role="alert">{error}</div>
          ) : orders.length === 0 ? (
            <div className="orders-empty"><ClipboardList size={32} /><strong>No orders yet</strong><span>Orders created through the storefront will appear here.</span></div>
          ) : (
            <div className="orders-grid">
              {orders.map((order) => {
                const product = order.product;
                const productImage = getFirstImage(product);
                return (
                  <article className="admin-order-card" key={order._id}>
                    <div className="admin-order-card-top">
                      <div><span className="admin-order-label">ORDER</span><strong>#{order._id.slice(-8).toUpperCase()}</strong></div>
                      <span className={`admin-order-status ${order.status === "paid" ? "is-paid" : "is-pending"}`}>{order.status || "pending"}</span>
                    </div>

                    <div className="admin-order-product">
                      {productImage ? <img src={productImage} alt={product?.productName || ""} /> : <span className="admin-order-product-placeholder"><ShoppingBag size={20} /></span>}
                      <div><small>Product</small><strong>{product?.productName || "Product no longer available"}</strong><span>Qty: 1</span></div>
                      <b>₹{Number(order.amount || 0).toLocaleString("en-IN")}</b>
                    </div>

                    <div className="admin-order-customer">
                      <strong>{order.name || "Customer"}</strong>
                      {order.email && <a href={`mailto:${order.email}`}><Mail size={14} />{order.email}</a>}
                      {order.phone && <a href={`tel:${order.phone}`}><Phone size={14} />{order.phone}</a>}
                      {order.address && <span><MapPin size={14} />{order.address}</span>}
                    </div>

                    <footer className="admin-order-footer"><span>{formatDate(order.createdAt)}</span>{order.razorpayOrderId && <span className="admin-order-payment-id">Payment ref: {order.razorpayOrderId}</span>}</footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Orders;
