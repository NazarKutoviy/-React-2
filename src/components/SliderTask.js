import React, { useState, useCallback } from "react";
import debounce from "lodash.debounce";
import "../App.css";

export default function SliderTask() {
  const [size, setSize] = useState(300);

  // debounce - зміна розміру лише після паузи 300мс
  const updateSize = useCallback(
    debounce((value) => {
      setSize(Number(value));
    }, 300),
    []
  );

  const handleChange = (e) => {
    updateSize(e.target.value);
  };

  return (
    <div className="slider">
      <h2>Завдання 1: Слайдер з debounce</h2>
      <input
        type="range"
        min="100"
        max="500"
        defaultValue="300"
        className="slider__input"
        onChange={handleChange}
      />
      <img
        src="https://via.placeholder.com/300"
        alt="example"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
        className="slider__image"
      />
    </div>
  );
}
