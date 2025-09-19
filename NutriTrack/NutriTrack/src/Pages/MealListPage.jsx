import React from "react";
import "./MealListPage.css";

const meals = [
  {
    name: "Grilled Chicken Salad",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcI8ycxOX4Hr19B3ErXntmkEdRdjp3GTF5-A&s", // Unsplash food image
    nutrients: ["High Protein", "Low Carbs", "Rich in Vitamins"]
  },
  {
    name: "Avocado Toast",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
    nutrients: ["Healthy Fats", "Fiber", "Potassium"]
  },
  {
    name: "Fruit Bowl",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvSyNutNQd9_7JLu6hvZbfpK_K0mZ-Y5jqpw&s",
    nutrients: ["Vitamins", "Antioxidants", "Natural Sugars"]
  },
  {
    name: "Oatmeal with Berries",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9gBjTJnLa6A4Kpv69N86A6KuSULFho_oC7w&s",
    nutrients: ["Fiber", "Iron", "Low GI Carbs"]
  }
];

export default function MealListPage() {
  return (
    <div className="page-container">
      <h1>🍴 Nutri Meals</h1>
      <p>Choose from a variety of healthy meals packed with nutrients</p>
      <div className="meal-list">
        {meals.map((meal, index) => (
          <div key={index} className="meal-card">
            <img src={meal.image} alt={meal.name} className="meal-image" />
            <h3>{meal.name}</h3>
            <ul>
              {meal.nutrients.map((nutrient, i) => (
                <li key={i}>{nutrient}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
