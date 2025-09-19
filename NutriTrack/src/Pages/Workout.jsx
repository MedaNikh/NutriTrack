import React, { useState } from "react";
import "./workout.css";

export default function DietPlan() {
  const [goal, setGoal] = useState("");
  const [condition, setCondition] = useState("");
  const [plan, setPlan] = useState(null);

  const dietPlans = {
    "Weight Loss": {
      color: "lightblue",
      plans: {
        None: {
          Breakfast: "Oats with fruits and green tea",
          Lunch: "Grilled chicken salad with veggies",
          Dinner: "Lentil soup & whole-grain bread",
          Snacks: "Nuts, seeds, and a protein shake"
        },
        Diabetes: {
          Breakfast: "Multigrain toast with boiled eggs",
          Lunch: "Brown rice, dal, and spinach sabzi",
          Dinner: "Bajra roti & mixed vegetable curry",
          Snacks: "Sprouts salad, herbal tea"
        },
        "High BP": {
          Breakfast: "Poha with vegetables, lemon water",
          Lunch: "Millets with dal & beans",
          Dinner: "Steamed fish with veggies",
          Snacks: "Low-salt popcorn, fruit salad"
        }
      }
    },
    "Muscle Gain": {
      color: "#3498db",
      plans: {
        None: {
          Breakfast: "Protein pancakes, banana, and milk",
          Lunch: "Brown rice, chicken breast, and broccoli",
          Dinner: "Grilled fish with sweet potatoes",
          Snacks: "Peanut butter sandwich, whey protein"
        },
        Diabetes: {
          Breakfast: "Moong dal chilla with curd",
          Lunch: "Quinoa with paneer & vegetables",
          Dinner: "Tofu stir-fry with brown rice",
          Snacks: "Roasted chickpeas, almonds"
        },
        "High BP": {
          Breakfast: "Dalia with milk & fruits",
          Lunch: "Steamed chicken, brown rice, veggies",
          Dinner: "Low-salt vegetable soup with roti",
          Snacks: "Cucumber sticks, green tea"
        }
      }
    },
    "Healthy Maintenance": {
      color: "#f39c12",
      plans: {
        None: {
          Breakfast: "Idli with sambhar & coconut chutney",
          Lunch: "Roti with dal, curry, and salad",
          Dinner: "Rice with rasam & veggies",
          Snacks: "Buttermilk, dry fruits"
        },
        Diabetes: {
          Breakfast: "Vegetable upma with green tea",
          Lunch: "Oats khichdi with sprouts",
          Dinner: "Millet dosa with chutney",
          Snacks: "Apple slices, walnuts"
        },
        "High BP": {
          Breakfast: "Ragi porridge, watermelon juice",
          Lunch: "Low-salt khichdi with vegetables",
          Dinner: "Baked fish with salad",
          Snacks: "Low-salt crackers, papaya"
        }
      }
    }
  };

  const handleGenerate = () => {
    if (goal && condition) {
      setPlan(dietPlans[goal].plans[condition]);
    }
  };

  return (
    <div className="diet-container">
      <h1 className="diet-title">Personalized Diet Planner</h1>
      <div className="diet-form">
        <select value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option value="">-- Select Goal --</option>
          <option value="Weight Loss">Weight Loss</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="Healthy Maintenance">Healthy Maintenance</option>
        </select>

        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="">-- Select Condition --</option>
          <option value="None">None</option>
          <option value="Diabetes">Diabetes</option>
          <option value="High BP">High BP</option>
        </select>

        <button onClick={handleGenerate}>Generate Diet Plan</button>
      </div>

      {plan && (
        <div
          className="diet-result"
          style={{ borderColor: dietPlans[goal].color }}
        >
          <h2 style={{ color: dietPlans[goal].color }}>Your Diet Plan</h2>
          <div className="meal-card">
            <h3>Breakfast</h3>
            <p>{plan.Breakfast}</p>
          </div>
          <div className="meal-card">
            <h3>Lunch</h3>
            <p>{plan.Lunch}</p>
          </div>
          <div className="meal-card">
            <h3>Dinner</h3>
            <p>{plan.Dinner}</p>
          </div>
          <div className="meal-card">
            <h3>Snacks</h3>
            <p>{plan.Snacks}</p>
          </div>
        </div>
      )}
    </div>
  );
}
