
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CSS/Login.css";



const Login = () => {
  const navigate = useNavigate()
  const api_url = import.meta.env.VITE_API
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      const res = await axios.post(`${api_url}/api/user/login`,formData)
      sessionStorage.setItem("token", res.data.token)
      window.dispatchEvent(new Event("auth-change"))
      navigate("/profile", { replace: true })
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to log in. Please try again.")
    }
  };

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      navigate('/profile', { replace: true })
    }
  }, [navigate])

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-header">
          <div className="login-icon">👋</div>
          <h1>Welcome Back!</h1>
          <p>Please enter your details to login.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {errorMessage && <p className="login-error" role="alert">{errorMessage}</p>}

          <div className="login-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-form-group">
            <label>Password</label>

            <div className="login-password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        <div className="login-footer">
          <p>
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;
