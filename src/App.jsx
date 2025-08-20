import { useState } from "react";
import './App.css'

export default function App() {
  const [count, setCount] = useState("");   // For main number input
  const [inputs, setInputs] = useState([]); // For generated inputs

  const handleCountChange = (e) => {
    const num = parseInt(e.target.value) || 0;
    setCount(e.target.value);
    setInputs(Array(num).fill("")); // Generate inputs dynamically
  };

  const handleChange = (index, value) => {
    const newInputs = [inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  return (
    <div>
      <h1> Input Field</h1>
      
      {/* input to enter number */}
      <input
        type="number"
        value={count}
        onChange={handleCountChange}
        placeholder="Enter number of inputs"
      />

      {/* Dynamic Inputs  */}

      <div >
        {inputs.map((val, index) => (
          <input
            key={index}
            type="text"
            value={val}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={`Input ${index + 1}`}  
          />
        ))}
      </div>
    </div>
  );
}
