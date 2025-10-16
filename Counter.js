import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Counter: {count}</h2>
      <button 
        onClick={() => setCount(count + 1)} 
        style={{ margin: "5px", padding: "10px 20px", backgroundColor: "lightgreen" }}
      >
        Increment
      </button>
      <button 
        onClick={() => setCount(count - 1)} 
        style={{ margin: "5px", padding: "10px 20px", backgroundColor: "lightcoral" }}
      >
        Decrement
      </button>
      <button 
        onClick={() => setCount(0)} 
        style={{ margin: "5px", padding: "10px 20px", backgroundColor: "lightblue" }}
      >
        Reset
      </button>
    </div>
  );
}

export default Counter;
