import React, { useEffect, useState } from "react";
import "./index.css";

const DEFAULT_WORKOUTS = {
  Monday: ["Push-ups", "Pike Push-ups", "Pseudo Planche Holds"],
  Tuesday: ["Inverted Rows (under table)", "Leg Raises", "Supermans"],
  Wednesday: ["Mobility & Shoulder Recovery"],
  Thursday: ["Bodyweight Squats", "Lunges", "Jump Squats"],
  Friday: ["L-sit Holds", "Handstand Practice", "Hollow Holds"],
  Saturday: ["Stretching & Yoga"],
  Sunday: ["Rest"],
};

export default function App() {
  const [startDate, setStartDate] = useState("");
  const [completedDays, setCompletedDays] = useState({});
  const [cheerDays, setCheerDays] = useState({});

  const toggleComplete = (day) => {
    setCompletedDays((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  const toggleCheer = (day) => {
    setCheerDays((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "auto" }}>
      <h1>🏋️ 6-Week Calisthenics Tracker</h1>

      <div style={{ margin: "10px 0" }}>
        <label>
          Start Date:{" "}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>
      </div>

      <h2>This Week</h2>

      {Object.entries(DEFAULT_WORKOUTS).map(([day, exercises]) => (
        <div
          key={day}
          style={{
            background: completedDays[day] ? "#bdfcc9" : "#f0f8ff",
            borderRadius: 10,
            padding: 10,
            marginBottom: 10,
            boxShadow: "0 0 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{day}</h3>
          <ul>
            {exercises.map((ex) => (
              <li key={ex}>
                {ex} {cheerDays[day] && "(Reduced – Cheer Practice)"}
              </li>
            ))}
          </ul>
          <button onClick={() => toggleComplete(day)}>
            {completedDays[day] ? "Completed ✅" : "Mark Complete"}
          </button>
          <label style={{ marginLeft: 10 }}>
            Cheer Day{" "}
            <input
              type="checkbox"
              checked={cheerDays[day] || false}
              onChange={() => toggleCheer(day)}
            />
          </label>
        </div>
      ))}

      <h3>🍽️ Nutrition Tips</h3>
      <ul>
        <li>Eat every 3–4 hours</li>
        <li>Focus on oats, rice, eggs, peanut butter, pasta</li>
        <li>Sleep 8 hours for recovery</li>
      </ul>
    </div>
  );
}