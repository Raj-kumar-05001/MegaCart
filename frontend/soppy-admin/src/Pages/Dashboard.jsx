
import React from "react";
import DashboardLayout from "../Components/DashboardLayout";
import {
  FaShoppingBag,
  FaUsers,
  FaBox,
  FaRupeeSign,
  FaArrowUp,
  FaArrowDown,
  FaEllipsisH
} from "react-icons/fa";
import {
  MdTrendingUp,
  MdShoppingCart,
  MdPendingActions
} from "react-icons/md";
import "./Dashboard.css";

const Dashboard = () => {

  const stats = [
    {
      title: "Total Revenue",
      value: "₹1,25,600",
      change: "+12.5%",
      icon: <FaRupeeSign />,
      color: "green",
      positive: true
    },
    {
      title: "Total Orders",
      value: "1,250",
      change: "+8.2%",
      icon: <FaShoppingBag />,
      color: "blue",
      positive: true
    },
    {
      title: "Total Products",
      value: "320",
      change: "+5.4%",
      icon: <FaBox />,
      color: "orange",
      positive: true
    },
    {
      title: "Total Customers",
      value: "850",
      change: "-2.1%",
      icon: <FaUsers />,
      color: "purple",
      positive: false
    }
  ];

  const orders = [
    { id: "#ORD-1025", customer: "Rahul Sharma", date: "27 Nov 2026", amount: "₹2,500", status: "Delivered" },
    { id: "#ORD-1024", customer: "Priya Singh", date: "27 Nov 2026", amount: "₹1,850", status: "Pending" },
    { id: "#ORD-1023", customer: "Amit Verma", date: "26 Nov 2026", amount: "₹3,200", status: "Processing" },
    { id: "#ORD-1022", customer: "Neha Gupta", date: "26 Nov 2026", amount: "₹950", status: "Cancelled" },
    { id: "#ORD-1021", customer: "Ankit Kumar", date: "25 Nov 2026", amount: "₹4,500", status: "Delivered" }
  ];

  const products = [
    { name: "Wireless Headphones", category: "Electronics", price: "₹1,999", sold: 120, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100" },
    { name: "Smart Watch", category: "Accessories", price: "₹2,499", sold: 98, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100" },
    { name: "Running Shoes", category: "Footwear", price: "₹1,599", sold: 85, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" },
    { name: "Backpack", category: "Fashion", price: "₹999", sold: 72, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100" }
  ];

  return (
    <DashboardLayout>
      <div className="dashboard">

        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back! Here's what's happening with your store.</p>
          </div>

          <button className="dashboard-date">
            Last 30 Days
          </button>
        </div>

        {/* Statistics */}
        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-top">
                <div className={`stat-icon ${item.color}`}>
                  {item.icon}
                </div>
                <FaEllipsisH className="stat-more" />
              </div>

              <p>{item.title}</p>
              <h2>{item.value}</h2>

              <div className={`stat-change ${item.positive ? "up" : "down"}`}>
                {item.positive ? <FaArrowUp /> : <FaArrowDown />}
                <span>{item.change}</span>
                <small>vs last month</small>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="dashboard-main-grid">

          {/* Sales Overview */}
          <div className="dashboard-panel sales-panel">
            <div className="panel-header">
              <div>
                <h3>Sales Overview</h3>
                <p>Your store performance</p>
              </div>
              <select>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 12 Months</option>
              </select>
            </div>

            <div className="sales-summary">
              <div>
                <h2>₹85,450</h2>
                <span><MdTrendingUp /> 18.5% increase</span>
              </div>
            </div>

            <div className="chart-container">
              <div className="chart-y-axis">
                <span>₹20k</span>
                <span>₹15k</span>
                <span>₹10k</span>
                <span>₹5k</span>
                <span>₹0</span>
              </div>

              <div className="chart-area">
                <div className="chart-grid-lines">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n}></span>
                  ))}
                </div>

                <svg viewBox="0 0 700 210" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M0 160 C50 145 65 110 110 125 S180 150 220 95 S290 115 330 85 S400 110 440 55 S510 95 550 60 S620 75 700 15 L700 210 L0 210 Z"
                    fill="url(#salesGradient)"
                  />

                  <path
                    d="M0 160 C50 145 65 110 110 125 S180 150 220 95 S290 115 330 85 S400 110 440 55 S510 95 550 60 S620 75 700 15"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="chart-labels">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="dashboard-panel order-summary">
            <div className="panel-header">
              <div>
                <h3>Order Summary</h3>
                <p>Current order status</p>
              </div>
            </div>

            <div className="order-summary-item">
              <div className="summary-icon pending">
                <MdPendingActions />
              </div>
              <div>
                <h4>Pending</h4>
                <p>Waiting for confirmation</p>
              </div>
              <strong>24</strong>
            </div>

            <div className="order-summary-item">
              <div className="summary-icon processing">
                <MdShoppingCart />
              </div>
              <div>
                <h4>Processing</h4>
                <p>Orders being prepared</p>
              </div>
              <strong>18</strong>
            </div>

            <div className="order-summary-item">
              <div className="summary-icon delivered">
                <FaShoppingBag />
              </div>
              <div>
                <h4>Delivered</h4>
                <p>Successfully completed</p>
              </div>
              <strong>156</strong>
            </div>
          </div>
        </div>

        {/* Bottom Content */}
        <div className="dashboard-bottom-grid">

          {/* Recent Orders */}
          <div className="dashboard-panel recent-orders">
            <div className="panel-header">
              <div>
                <h3>Recent Orders</h3>
                <p>Latest customer orders</p>
              </div>
              <button className="view-all">View All</button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index}>
                      <td className="order-id">{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.date}</td>
                      <td className="order-amount">{order.amount}</td>
                      <td>
                        <span className={`order-status ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="dashboard-panel top-products">
            <div className="panel-header">
              <div>
                <h3>Top Selling Products</h3>
                <p>Best performing products</p>
              </div>
              <FaEllipsisH />
            </div>

            <div className="product-list">
              {products.map((product, index) => (
                <div className="top-product-item" key={index}>
                  <img src={product.image} alt={product.name} />

                  <div className="top-product-info">
                    <h4>{product.name}</h4>
                    <p>{product.category}</p>
                  </div>

                  <div className="top-product-price">
                    <strong>{product.price}</strong>
                    <small>{product.sold} sold</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
