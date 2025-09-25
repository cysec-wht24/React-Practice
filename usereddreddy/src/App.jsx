import './App.css';
import React, { useReducer } from 'react';

const ACTION = {
  INCREMENT: 'increment',
  DECREMENT: 'decrement'
}

// To update state, you call dispatch with an action object
//  (like { type: ACTION.INCREMENT }).

function reducer(state, action) {
  switch (action.type) {
    case ACTION.INCREMENT:
      return { count: state.count + 1 };
    case ACTION.DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
}

export default function App() {

  const [state, dispatch] = useReducer(reducer, {count: 0});
  // The reducer updates the state based on the action, 
  // and React re-renders the component.

  function increment() {
    dispatch({ type: ACTION.INCREMENT })
  }

  function decrement() {
    dispatch({ type: ACTION.DECREMENT })
  }

  return (
    <>
      <button onClick={increment}>+</button>
      <span>{state.count}</span>
      <button onClick={decrement}>-</button>
    </>
  );
};

