// client/src/pages/Login.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../services/api";
import { setAuthToken } from "../utils/auth";
import "./Login.css";

const Login = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [marketData, setMarketData] = useState({
        dow: "+0.45%",
        nasdaq: "+0.89%",
        sp500: "+0.67%",
        activeTraders: "125,843"
    });
    const [showPassword, setShowPassword] = useState(false);
    const [backgroundLoaded, setBackgroundLoaded] = useState(false);
    const [loginSuccess, setLoginSuccess] = useState(false);
    const [shakeForm, setShakeForm] = useState(false);
    const navigate = useNavigate();
    
    // Refs for DOM elements
    const loginBtnRef = useRef(null);
    const loginFormRef = useRef(null);
    const loginContainerRef = useRef(null);

    useEffect(() => {
        const img = new Image();
        img.src = "https://static.theprint.in/wp-content/uploads/2024/06/ANI-20240625040957.jpg";
        img.onload = () => {
            setBackgroundLoaded(true);
            // Use ref instead of querySelector
            if (loginContainerRef.current) {
                loginContainerRef.current.classList.add('background-loaded');
            }
        };
        
        // Cleanup
        return () => {
            if (loginContainerRef.current) {
                loginContainerRef.current.classList.remove('background-loaded');
            }
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setMarketData(prev => ({
                ...prev,
                dow: `${Math.random() > 0.5 ? '+' : '-'}${(Math.random() * 0.8).toFixed(2)}%`,
                nasdaq: `${Math.random() > 0.5 ? '+' : '-'}${(Math.random() * 1.2).toFixed(2)}%`,
                activeTraders: Math.floor(120000 + Math.random() * 10000).toLocaleString()
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Reset shake animation after it completes
    useEffect(() => {
        if (shakeForm) {
            const timer = setTimeout(() => {
                setShakeForm(false);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [shakeForm]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        setLoginSuccess(false);
        setShakeForm(false);

        const demoUsers = {
            "demo": "demo123",
            "trader": "trade123",
            "investor": "invest123"
        };

        if (demoUsers[formData.username] && formData.password === demoUsers[formData.username]) {
            console.log("Using demo login for:", formData.username);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));
            
            const mockUser = {
                id: formData.username === "demo" ? 1 : formData.username === "trader" ? 2 : 3,
                username: formData.username,
                email: `${formData.username}@trademaster.com`,
                virtualBalance: 10000 + (Math.random() * 5000),
                level: formData.username === "trader" ? "Intermediate" : "Beginner",
                avatar: `https://ui-avatars.com/api/?name=${formData.username}&background=0ea5e9&color=fff&bold=true`
            };
            
            const mockToken = "tm-pro-jwt-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9);
            
            localStorage.setItem("token", mockToken);
            localStorage.setItem("user", JSON.stringify(mockUser));
            
            // Set success state instead of manipulating DOM directly
            setLoginSuccess(true);
            
            setTimeout(() => {
                navigate("/dashboard");
            }, 500);
            
            setLoading(false);
            return;
        }

        try {
            const response = await authAPI.login(formData);
            
            if (response.data.token) {
                setAuthToken(response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                
                // Set success state
                setLoginSuccess(true);
                
                setTimeout(() => {
                    navigate("/dashboard");
                }, 500);
            }
        } catch (err) {
            console.error("Login error:", err);
            
            // Set shake state instead of manipulating DOM directly
            setShakeForm(true);
            
            if (err.response) {
                setError(err.response.data?.error || `Authentication failed (${err.response.status})`);
            } else if (err.request) {
                setError("⚠️ Connection error. Please check your network and try again.");
            } else {
                setError("Login failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="login-container" ref={loginContainerRef}>
            {/* Background */}
            <div className="background-wrapper">
                <div className="background-image"></div>
                <div className="background-overlay"></div>
            </div>

            {!backgroundLoaded && (
                <div className="background-skeleton">
                    <div className="skeleton-pulse"></div>
                </div>
            )}

            {/* Stock Market Ticker */}
            <div className="stock-ticker">
                <div className="ticker-content">
                    <span className="live-indicator">
                        <span className="live-dot"></span>
                        LIVE MARKET
                    </span>
                    <span>NASDAQ <span className="up">↑ 0.89%</span></span>
                    <span>S&P 500 <span className="up">↑ 0.67%</span></span>
                    <span>DOW <span className="up">↑ 0.45%</span></span>
                    <span>BITCOIN <span className="down">↓ 2.34%</span></span>
                    <span>TESLA <span className="up">↑ 1.23%</span></span>
                    <span>APPLE <span className="down">↓ 0.56%</span></span>
                    <span>GOOGLE <span className="up">↑ 0.78%</span></span>
                    <span>MICROSOFT <span className="up">↑ 1.12%</span></span>
                </div>
            </div>

            <div className="login-wrapper">
                <div className="login-grid">
                    {/* Left Panel - Trading Platform Info */}
                    <div className="info-panel">
                        <div className="brand-header">
                            <div className="logo-container">
                                <div className="logo-icon">
                                    <i className="fas fa-chart-line"></i>
                                </div>
                                <h1 className="logo-text">
                                    <span className="gradient-text">TradeMaster</span>
                                    <span className="pro-badge">PRO</span>
                                </h1>
                            </div>
                            <p className="tagline">Next-Generation Trading Platform</p>
                        </div>

                        {/* Live Market Data */}
                        <div className="market-widget">
                            <div className="widget-header">
                                <i className="fas fa-broadcast-tower"></i>
                                <h3>Live Market</h3>
                                <span className="online-status"></span>
                            </div>
                            
                            <div className="market-stats">
                                <div className="stat-row">
                                    <span className="stat-label">DOW JONES</span>
                                    <span className={`stat-value ${marketData.dow.startsWith('+') ? 'up' : 'down'}`}>
                                        {marketData.dow}
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">NASDAQ</span>
                                    <span className={`stat-value ${marketData.nasdaq.startsWith('+') ? 'up' : 'down'}`}>
                                        {marketData.nasdaq}
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">S&P 500</span>
                                    <span className={`stat-value ${marketData.sp500.startsWith('+') ? 'up' : 'down'}`}>
                                        {marketData.sp500}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="active-traders">
                                <i className="fas fa-users"></i>
                                <div className="traders-info">
                                    <div className="count">{marketData.activeTraders}</div>
                                    <div className="label">Active Traders</div>
                                </div>
                            </div>
                        </div>

                        {/* Platform Features */}
                        <div className="features-section">
                            <h3 className="section-title">
                                <i className="fas fa-star"></i>
                                Why TradeMaster Pro?
                            </h3>
                            <div className="features-grid">
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        <i className="fas fa-play-circle"></i>
                                    </div>
                                    <div className="feature-content">
                                        <h4>Live Trading Simulator</h4>
                                        <p>Practice with real market data</p>
                                    </div>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        <i className="fas fa-graduation-cap"></i>
                                    </div>
                                    <div className="feature-content">
                                        <h4>Expert Tutorials</h4>
                                        <p>Learn from trading veterans</p>
                                    </div>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        <i className="fas fa-chart-pie"></i>
                                    </div>
                                    <div className="feature-content">
                                        <h4>Advanced Analytics</h4>
                                        <p>Real-time performance tracking</p>
                                    </div>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon">
                                        <i className="fas fa-shield-alt"></i>
                                    </div>
                                    <div className="feature-content">
                                        <h4>Risk-Free Environment</h4>
                                        <p>Learn without financial risk</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Demo Info */}
                        <div className="demo-card">
                            <div className="demo-header">
                                <i className="fas fa-flask"></i>
                                <h4>Demo Mode Active</h4>
                            </div>
                            <p className="demo-text">
                                Test the platform with $10,000 virtual capital
                            </p>
                        </div>
                    </div>

                    {/* Right Panel - Login Form */}
                    <div className="form-panel">
                        <div className="form-header">
                            <div className="welcome-section">
                                <h2>
                                    <i className="fas fa-sign-in-alt"></i>
                                    Welcome Back
                                </h2>
                                <p className="subtitle">Access your trading dashboard</p>
                            </div>
                        </div>

                        {/* Login Form */}
                        <form 
                            className={`login-form ${shakeForm ? 'shake' : ''}`} 
                            onSubmit={handleSubmit}
                            ref={loginFormRef}
                        >
                            {error && (
                                <div className="error-message">
                                    <i className="fas fa-exclamation-triangle"></i>
                                    {error}
                                </div>
                            )}

                            <div className="input-group">
                                <label className="input-label">
                                    <i className="fas fa-user"></i>
                                    Username or Email
                                </label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="trader@trademaster.com"
                                        className="form-input"
                                        disabled={loading}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">
                                    <i className="fas fa-lock"></i>
                                    Password
                                </label>
                                <div className="input-wrapper password-input">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="form-input"
                                        disabled={loading}
                                    />
                                    <button 
                                        type="button" 
                                        className="toggle-password"
                                        onClick={togglePasswordVisibility}
                                    >
                                        <i className={`fas fa-${showPassword ? 'eye-slash' : 'eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            <div className="form-options">
                                <label className="checkbox">
                                    <input type="checkbox" />
                                    <span className="checkmark"></span>
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-password">
                                    Forgot password?
                                </a>
                            </div>

                            <button 
                                type="submit" 
                                ref={loginBtnRef}
                                className={`login-button ${loading ? 'loading' : ''} ${loginSuccess ? 'login-success' : ''}`}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Signing In...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-arrow-right-to-bracket"></i>
                                        Sign In to Dashboard
                                    </>
                                )}
                            </button>

                            <div className="social-login">
                                <div className="divider">
                                    <span>Or continue with</span>
                                </div>
                                <div className="social-buttons">
                                    <button type="button" className="social-btn google">
                                        <i className="fab fa-google"></i>
                                        Google
                                    </button>
                                    <button type="button" className="social-btn microsoft">
                                        <i className="fab fa-microsoft"></i>
                                        Microsoft
                                    </button>
                                </div>
                            </div>

                            {/* Demo Credentials */}
                            <div className="demo-credentials">
                                <h4>
                                    <i className="fas fa-key"></i>
                                    Demo Access
                                </h4>
                                <div className="credentials-list">
                                    <div className="credential-item">
                                        <span className="label">Username:</span>
                                        <code>demo</code>
                                    </div>
                                    <div className="credential-item">
                                        <span className="label">Password:</span>
                                        <code>demo123</code>
                                    </div>
                                </div>
                            </div>

                            <div className="signup-prompt">
                                <p>
                                    New to trading?{" "}
                                    <Link to="/register" className="signup-link">
                                        Start Learning Now
                                        <i className="fas fa-arrow-right"></i>
                                    </Link>
                                </p>
                            </div>
                        </form>

                        {/* Security Info */}
                        <div className="security-info">
                            <i className="fas fa-shield-check"></i>
                            <span>256-bit encryption • Secure connection</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;