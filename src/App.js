import React from "react";
import Greeting from "./components/Greeting";
import Message from "./components/Message";
import Button from "./components/Button";

function App() {
  const handleClick = () => {
    console.log("Кнопка натиснута!");
  };

  return (
    <div>
      <Greeting name="Іван" />
      <Message text="Це моє друге React-завдання!" />
      <Button onClick={handleClick} />
    </div>
  );
}

export default App;
