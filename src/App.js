import React from "react";
import "./App.css";
import SliderTask from "./components/SliderTask";
import BoxTask from "./components/BoxTask";

export default function App() {
  return (
    <div className="App">
      <SliderTask />
      <h2>Завдання 2: Рух коробки</h2>
      <BoxTask />
    </div>
  );
}
