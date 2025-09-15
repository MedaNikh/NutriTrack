import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import BMI from "./Pages/BMI";
import Progress from "./Pages/Progress";
import MealList from "./Pages/MealListPage";
import Workout from "./Pages/Workout";
import Contact from "./Pages/Contact";

export default function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("nutritrack-user");
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={user ? <Navigate to="/home" /> : <Login setUser={setUser} />}
        />

        {/* Login */}
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* Protected Routes */}
        {user && (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/bmi" element={<BMI />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/meals" element={<MealList />} />
          </>
        )}

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
