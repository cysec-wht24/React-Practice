import React, { useRef, useState, useEffect } from 'react';

function Example() {
  const inputRef = useRef(null);        // for a DOM element
  const intervalIdRef = useRef(null);   // storing a mutable value
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Focus the <input> once after mount
    inputRef.current?.focus();  
  }, []);

  const startTimer = () => {
    intervalIdRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalIdRef.current);
  };

  return (
    <div>
      <input ref={inputRef} placeholder="auto-focus here" />
      <p>Count: {count}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}

export default Example;

