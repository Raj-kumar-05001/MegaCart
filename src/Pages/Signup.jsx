
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CSS/Signup.css";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate()
  const api_url = import.meta.env.VITE_API

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit =async(e)=>{
  e.preventDefault();
    setErrorMessage("");
    try {
      const res  = await axios.post(`${api_url}/api/user/register`,formData)
      sessionStorage.setItem("token", res.data.token)
      window.dispatchEvent(new Event("auth-change"))
      navigate("/profile", { replace: true })
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to create your account. Please try again.")
    }
  }

useEffect(()=>{
    if(sessionStorage.getItem('token')){
      navigate('/profile', { replace: true })
    }
  }, [navigate])
 

  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-header">
          <h1>Create Account</h1>
          <p>Join us today! Create your account to get started.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {errorMessage && <p className="signup-error" role="alert">{errorMessage}</p>}

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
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
          <div className="terms">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the Terms & Conditions
            </label>
          </div>

          <button type="submit" className="signup-submit">
            Create Account
          </button>

        </form>

        <div className="signup-footer">
          <p>
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Signup;
