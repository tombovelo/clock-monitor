import React from 'react';
import { useDispatch } from 'react-redux';
import { startStop, reset } from '../redux/timerAction';

const TimerControls = () => {
  
  const dispatch = useDispatch();

  const handleReset = () => {
    const beep = document.getElementById('beep');
    beep.pause();
    beep.currentTime = 0;
    dispatch(reset());
  };

  return (
    <div className="timer-controls">
      <button id="start_stop" onClick={() => dispatch(startStop())}>
        Start/Pause
      </button>
      <button id="reset" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};

export default TimerControls;