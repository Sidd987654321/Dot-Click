import { useState } from "react";
import "./index.css";

function getRandomColor() {
  let color = "#";
  let allowedValues = "1234567890abcdef";
  for (let i=0; i<6; i++) {
    color += allowedValues[Math.floor(Math.random() * allowedValues.length)];
  }
  return color;
}

function App() {
  const [circles, setCircles] = useState([]);
  const [redoCircles, setRedoCircles] = useState([]);

  function handleClick(e) {
    const obj = {
      id: Date.now(),
      x: e.clientX - 10 + "px",
      y: e.clientY - 10 + "px",
      color: getRandomColor(),
    };

    setCircles([...circles, obj]);
    setRedoCircles([]);
  }

  function undo() {
    if (circles.length === 0) return;
    const last = circles[circles.length - 1];
    setRedoCircles([...redoCircles, last]);
    setCircles(circles.slice(0, -1));
  }

  function redo() {
    if (redoCircles.length === 0) return;
    const last = redoCircles[redoCircles.length - 1];
    setCircles([...circles, last]);
    setRedoCircles(redoCircles.slice(0, -1));
  }

  function reset() {
    setCircles([]);
    setRedoCircles([]);
  }

  return (
    <>
      <div className="buttons">

        <button onClick={undo} disabled={circles.length === 0}> Undo </button>
        <button onClick={redo} disabled={redoCircles.length === 0}> Redo </button>
        <button onClick={reset} disabled={circles.length === 0 && redoCircles.length === 0}> Reset </button>

      </div>

      <div className="screen" onClick={handleClick}>
        {circles.map((obj) => {
          return(
            <div
              key={obj.id}
              className="circle"
              style={{
                top: obj.y,
                left: obj.x,
                backgroundColor: obj.color,
              }}
            ></div>
          );
        })}
      </div>
    </>
  );
}
export default App;