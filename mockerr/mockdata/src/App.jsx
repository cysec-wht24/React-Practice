import './App.css';
import React from 'react';
import { useState, useEffect } from 'react';

export default function App() {

  const [data, setData] = useState([]);
  const [count, setCount] = useState();

  const fetchdata = async () => {
    try {
      if (count < 1 || count > 20) {
        alert('Please enter a number between 1 and 20');
        return;
      }
      const response = await fetch(`http://localhost:4000/api/gods?n=${count}`);
      const json = await response.json();
      setData(json.gods);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  }

  useEffect(() => {
    if (count > 0) {
      fetchdata();
    }
    // fetchdata();
  }, [count]);

  return (
    <div className='content'>
      <h1>Mock Data</h1>

      <div className="input-section">
        <input
          type='number'
          value={count}
          min={1}
          max={20}
          placeholder='Enter number of names'
          onChange={(e) => setCount(e.target.value)}
        />
        <button onClick={fetchdata}>Get Data</button>
      </div>

      <ul className="data-list">
        {data.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>

  );
};
