
import { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./CSS/Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [token, setToken] = useState(() => sessionStorage.getItem("token"));

  useEffect(() => {
    const updateToken = () => setToken(sessionStorage.getItem("token"));
    window.addEventListener("auth-change", updateToken);
    return () => window.removeEventListener("auth-change", updateToken);
  }, []);

  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span>Mega</span>Cart
        </Link>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/products" onClick={() => setMenuOpen(false)}>Product</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>

          <div className="mobile-auth">
            {token ? (
              <Link to="/profile" className="profile-btn" aria-label="User Profile" title="Profile" onClick={() => setMenuOpen(false)}>
                <FiUser aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/signup" className="signup-btn" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        </ul>

        {
          token ?
          <Link to="/profile" className="profile-btn" aria-label="User Profile" title="Profile">
            <FiUser aria-hidden="true" />
          </Link>:
          <div className="auth-buttons">
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/signup" className="signup-btn">Sign Up</Link>
        </div>
        
        }

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>
    </header>
  );
};

export default Header;
