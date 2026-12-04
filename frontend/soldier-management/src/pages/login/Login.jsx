import "./Login.css";
import ArmyLogo from "../../assets/images/army_logo.png";
import ArmyBg from "../../assets/images/army.jpg";
import React, { useState, useEffect } from "react";
import api from "../../services/api.js";
import Swal from "sweetalert2";
import { useNavigate, useLocation } from "react-router-dom";
import Loader from "../../components/loader/Loader.jsx";

function Login() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [rememberMe, setrememberMe] = useState(false);
  const [showPassword, setshowPassword] = useState(false);
  const [emailError, setemailError] = useState("");
  const [passError, setpassError] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    let isValid = true;
    if (email.trim() === "") {
      setemailError("Please Enter Email");
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      setemailError("Please Enter valid Email");
      isValid = false;
    } else {
      setemailError("");
    }
    if (password.trim() === "") {
      setpassError("Please Enter Password");
      isValid = false;
    } else {
      setpassError("");
    }
    if (!isValid) {
      return;
    }

    try {
      const response = await api.post("auth/login", {
        email,
        password,
      });

      if (response.data.status) {
        setLoading(true);
        setTimeout(() => {
          navigate("/home");
        }, 2000);
      }
    } catch (error) {
      console.error("Login error:", error);
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: error.response?.data?.message || "Please try again later.",
      });
    }
  }
  useEffect(() => {
    if (location.state?.message) {
      Swal.fire({
        icon: "warning",
        title: "Access Denied",
        text: location.state.message,
      });

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  return (
    <>
      {loading && <Loader />}
      <div
        className="login-page"
        style={{
          backgroundImage: `url(${ArmyBg})`,
        }}
      >
        <div className="card login-card">
          <div className="card-body">
            <div className="text-center mb-0 ">
              <img
                src={ArmyLogo}
                alt="Army Logo"
                width={140}
                className="logo img-fluid "
              />
            </div>
            <h3 className="card-title text-center">Soldier Login</h3>
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label text-white">Email address</label>

                <input
                  type="email"
                  className={`form-control input-field ${emailError ? "is-invalid" : ""}`}
                  placeholder="Enter your email"
                  name="email"
                  maxLength={50}
                  autoComplete="off"
                  value={email}
                  onChange={(e) => {
                    setemail(e.target.value);
                    setemailError("");
                  }}
                />

                <small className="error-text">{emailError}</small>
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Password</label>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`form-control input-field ${passError ? "is-invalid" : ""}`}
                    placeholder="Enter your password"
                    name="password"
                    maxLength={16}
                    value={password}
                    onChange={(e) => {
                      setpassword(e.target.value);
                      setpassError("");
                    }}
                  />

                  <span
                    className="input-group-text"
                    style={{ cursor: "pointer" }}
                    onClick={() => setshowPassword(!showPassword)}
                  >
                    <i
                      className={showPassword ? "bi bi-eye" : "bi bi-eye-slash"}
                    />
                  </span>
                </div>

                <small className="error-text">{passError}</small>
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setrememberMe(e.target.checked)}
                />

                <label className="form-check-label text-white">
                  Remember Me
                </label>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-army">
                  Login
                </button>
              </div>

              <div className="text-center mt-2">
                <a href="forgot_password.php" className="forgot-text small">
                  Forgot Password?
                </a>
              </div>

              <p className="mt-3 small text-center text-white">
                If you are not registered, please contact admin.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
