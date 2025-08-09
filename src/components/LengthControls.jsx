import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  incrementBreak,
  decrementBreak,
  incrementSession,
  decrementSession,
} from '../redux/timerAction';

const LengthControls = () => {
  
  const { breakLength, sessionLength } = useSelector((state) => state);
  const dispatch = useDispatch();

  return (
    <div className="length-controls">
      <div className="break-control">
        <h2 id="break-label">Break Length</h2>
        <button id="break-decrement" onClick={() => dispatch(decrementBreak())}>-</button>
        <span id="break-length">{breakLength}</span>
        <button id="break-increment" onClick={() => dispatch(incrementBreak())}>+</button>
      </div>

      <div className="session-control">
        <h2 id="session-label">Session Length</h2>
        <button id="session-decrement" onClick={() => dispatch(decrementSession())}>-</button>
        <span id="session-length">{sessionLength}</span>
        <button id="session-increment" onClick={() => dispatch(incrementSession())}>+</button>
      </div>
    </div>
  );
};

export default LengthControls;