import React, { useState, useEffect, useCallback } from "react";
import debounce from "lodash.debounce";
import "../App.css";

export default function BoxTask() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  // debounce - оновлюємо координати раз у 100мс
  const updatePosition = useCallback(
    debounce((x, y) => {
      setPos({ x, y });
    }, 100),
    []
  );

  useEffect(() => {
    const handleMove = (e) => {
      updatePosition(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [updatePosition]);

  return (
    <div
      id="box"
      style={{
        left: pos.x,
        top: pos.y,
      }}
    ></div>
  );
}
