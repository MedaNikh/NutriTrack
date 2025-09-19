import React from 'react'

export default function MealList({ meals, onDeleteMeal }) {
  return (
    <div className="meal-list">
      <h3>Meals</h3>
      {meals.length === 0 ? <p>No meals logged yet.</p> : (
        <ul>
          {meals.map(m => (
            <li key={m.id} className="meal-item">
              <div>
                <strong>{m.name}</strong>
                <div className="meta">{m.calories} kcal · P:{m.protein||0} C:{m.carbs||0} F:{m.fat||0}</div>
              </div>
              <div>
                <button className="btn small" onClick={() => onDeleteMeal(m.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
