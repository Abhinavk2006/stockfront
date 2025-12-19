mport React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>📈 Stock Learner</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/market" style={styles.link}>Market</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/login" style={styles.link}>Login</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    gap: "2rem"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    transition: "opacity 0.3s"
  }
};

export default Navbar;
