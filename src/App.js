import React, { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(12);
  const [randomString, setRandomString] = useState("");

  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

  // useCallback Hook
  const generateRandomString = useCallback(() => {
    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }

    setRandomString(result);
  }, [length]);

  // useEffect Hook
  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="container">
      <h1>Random String Generator</h1>

      <div className="card">
        <textarea
          value={randomString}
          readOnly
          rows="4"
        />

        <div className="controls">
          <label>
            String Length: <strong>{length}</strong>
          </label>

          <input
            type="range"
            min="5"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />

          <button onClick={generateRandomString}>
            Generate Random String
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;