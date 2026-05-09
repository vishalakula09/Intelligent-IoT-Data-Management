import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
 
function Login() {
  const navigate = useNavigate();
 
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const [showPassword, setShowPassword] = useState(false);
 
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
 
  const handleLoginSubmit = (e) => {
    e.preventDefault();
 
    if (email && password) {
      setStep(2);
    }
  };
 
  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
 
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
 
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };
 
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
 
  const handleVerifyCode = (e) => {
    e.preventDefault();
 
    const enteredCode = otp.join("");
 
    if (enteredCode.length === 6) {
      sessionStorage.setItem("iot_auth", "true");
      navigate("/");
    } else {
      alert("Please enter the 6-digit verification code.");
    }
  };
 
  const handleResendCode = () => {
    alert("A new verification code has been sent.");
  };
 
  const handleBackToLogin = () => {
    setStep(1);
    setOtp(["", "", "", "", "", ""]);
  };
 
  return (
    <div className="login-page">
      <div className="login-card">
        {step === 1 ? (
          <>
            <div className="login-logo">
              <span>IoT</span>
            </div>
 
            <h1>Welcome Back</h1>
 
            <p className="login-subtitle">
              Sign in to continue to Intelligent IoT Data Management
            </p>
 
            <form className="login-form" onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
 
              <div className="form-group">
                <label>Password</label>
 
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
 
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
 
              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                </label>
 
                <a href="#" className="forgot-link">
                  Forgot password?
                </a>
              </div>
 
              <button type="submit" className="login-button">
                Login
              </button>
            </form>
 
            <p className="signup-text">
              Don&apos;t have an account? <a href="#">Sign up</a>
            </p>
          </>
        ) : (
          <>
            <div className="login-logo">
              <span>IoT</span>
            </div>
 
            <h1>Two-Factor Authentication</h1>
 
            <p className="login-subtitle">
              Enter the 6-digit verification code sent to your email address.
            </p>
 
            <form className="login-form" onSubmit={handleVerifyCode}>
              <div className="otp-container">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    className="otp-input"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    ref={(el) => (inputRefs.current[index] = el)}
                  />
                ))}
              </div>
 
              <button type="submit" className="login-button">
                Verify Code
              </button>
            </form>
 
            <div className="twofactor-actions">
              <button
                type="button"
                className="text-button"
                onClick={handleResendCode}
              >
                Resend Code
              </button>
 
              <button
                type="button"
                className="text-button"
                onClick={handleBackToLogin}
              >
                Back to Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
 
export default Login;