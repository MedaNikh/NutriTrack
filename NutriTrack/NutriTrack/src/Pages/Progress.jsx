import React, { useEffect, useState } from "react";

export default function Progress() {
  const targetCalories = 2000;
  const [meals, setMeals] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);

  useEffect(() => {
    const storedMeals = JSON.parse(localStorage.getItem("consumedMeals")) || [];
    setMeals(storedMeals);
    setTotalCalories(storedMeals.reduce((sum, meal) => sum + meal.calories, 0));
  }, []);

  return (
    <div className="page-container">
      <h2>Your Diet Progress</h2>
      <p>{totalCalories} / {targetCalories} kcal consumed</p>

      {/* Progress Bar */}
      <div style={{ width: "100%", maxWidth: "500px", background: "#eee", borderRadius: "10px" }}>
        <div
          style={{
            width: `${(totalCalories / targetCalories) * 100}%`,
            background: "#43a047",
            padding: "10px",
            borderRadius: "10px",
            color: "white",
            textAlign: "center"
          }}
        >
          {Math.round((totalCalories / targetCalories) * 100)}%
        </div>
      </div>

      {/* List of consumed meals */}
      <div style={{ marginTop: "20px", textAlign: "left" }}>
        <h3>Meals Consumed:</h3>
        <ul>
          {meals.map((meal, i) => (
            <li key={i}>
              {meal.name} - {meal.calories} kcal
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
