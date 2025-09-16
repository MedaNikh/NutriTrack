import React, { useEffect, useState } from "react";
import "./Progress.css";

export default function Progress() {
  const targetCalories = 2000;
  const [meals, setMeals] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);
  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");

  useEffect(() => {
    const storedMeals = JSON.parse(localStorage.getItem("consumedMeals")) || [];
    setMeals(storedMeals);
    setTotalCalories(storedMeals.reduce((sum, meal) => sum + meal.calories, 0));
  }, []);

  const handleAddMeal = () => {
    if (!mealName || !mealCalories || isNaN(mealCalories)) {
      alert("Please enter valid meal name and calories!");
      return;
    }

    const newMeal = { name: mealName, calories: parseInt(mealCalories) };
    const updatedMeals = [...meals, newMeal];

    setMeals(updatedMeals);
    setTotalCalories(updatedMeals.reduce((sum, meal) => sum + meal.calories, 0));

    localStorage.setItem("consumedMeals", JSON.stringify(updatedMeals));

    // clear inputs
    setMealName("");
    setMealCalories("");
  };

  const progressPercent = Math.min((totalCalories / targetCalories) * 100, 100);

  return (
    <div className="progress-page">
      <h2 className="progress-title">Your Diet Progress</h2>
      <p className="progress-subtitle">
        {totalCalories} / {targetCalories} kcal consumed
      </p>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        >
          {Math.round(progressPercent)}%
        </div>
      </div>

      {/* Meal Input Box */}
      <div className="meal-input-section">
        <input
          type="text"
          placeholder="Meal Name"
          value={mealName}
          onChange={(e) => setMealName(e.target.value)}
          className="meal-input"
        />
        <input
          type="number"
          placeholder="Calories"
          value={mealCalories}
          onChange={(e) => setMealCalories(e.target.value)}
          className="meal-input"
        />
        <button onClick={handleAddMeal} className="add-meal-btn">Add Meal</button>
      </div>

      {/* Meals List */}
      <div className="meals-section">
        <h3 className="meals-title">Meals Consumed:</h3>
        {meals.length > 0 ? (
          <ul className="meals-list">
            {meals.map((meal, index) => (
              <li key={index} className="meal-item">
                <span className="meal-name">{meal.name}</span>
                <span className="meal-calories">{meal.calories} kcal</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-meals">No meals recorded yet.</p>
        )}
      </div>
    </div>
  );
}
