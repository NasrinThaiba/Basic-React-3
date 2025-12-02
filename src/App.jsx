import { useState } from "react";
import "./App.css"

const Colors = ["pink", "green", "blue", "yellow", "purple"];

function App() {
  const [bgColor, setBgColor] = useState("white"); // Initial background color
  
  const onClick = (color) => () => {
    setBgColor(color);
  } 
  return (
    <div className="App" style={{backgroundColor: bgColor}}>
      {Colors.map((color) => {
        return (
        <button
        type = "button"
        key = {color}
        onClick={onClick(color)}
        className={bgColor === color ? "selected" : ""} >
         {color}
        </button>
        ) 
      })}
    </div>
  );
}

export default App;
