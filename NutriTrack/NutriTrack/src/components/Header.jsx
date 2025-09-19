import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("nutritrack-user");
    navigate("/");
  };

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/home" style={styles.link}>Home</Link>
        <Link to="/bmi" style={styles.link}>BMI Calculator</Link>
        <Link to="/progress" style={styles.link}>Progress</Link>
        <Link to="/meals" style={styles.link}>Meal List</Link>
        <button onClick={logout} style={styles.button}>Logout</button>
      </nav>
    </header>
  );
}

const styles = {
  header: { background: "#4CAF50", padding: "1rem", color: "white" },
  nav: { display: "flex", alignItems: "center", gap: "1rem" },
  link: { color: "white", textDecoration: "none", fontWeight: "bold" },
  button: { marginLeft: "auto", background: "white", color: "#4CAF50", border: "none", padding: "5px 10px", cursor: "pointer" }
};
