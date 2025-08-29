import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);

  const handleSubmit = async () => {
    try {
      const arrayInput = input.split(",").map((x) => x.trim());
      const res = await axios.post("http://localhost:3000/bfhl", { data: arrayInput });
      setResponse(res.data);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="app">
      <h1>BFHL Challenge</h1>
      <p>Enter array values separated by commas:</p>
      <input
        type="text"
        placeholder='Example: a,1,334,4,R,$'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>

      {response && (
        <div className="response">
          <h2>API Response</h2>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
