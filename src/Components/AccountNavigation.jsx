import { Link } from "react-router-dom";
import { CircleUserRound, ClipboardList, ShoppingCart } from "lucide-react";
import "./CSS/AccountNavigation.css";

const AccountNavigation = ({ active }) => (
  <nav className="account-page-navigation" aria-label="Your account">
    <Link className={active === "profile" ? "active" : ""} to="/profile"><CircleUserRound size={17} /> My Profile</Link>
    <Link className={active === "orders" ? "active" : ""} to="/orders"><ClipboardList size={17} /> My Orders</Link>
    <Link className={active === "cart" ? "active" : ""} to="/cart"><ShoppingCart size={17} /> Shopping Cart</Link>
  </nav>
);

export default AccountNavigation;
