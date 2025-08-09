import {
    INCREMENT_BREAK,
    DECREMENT_BREAK,
    INCREMENT_SESSION,
    DECREMENT_SESSION,
    START_STOP,
    RESET,
    TICK,
    SWITCH_SESSION,
  } from './timerAction';
  
  const initialState = {
    breakLength: 5,
    sessionLength: 25,
    timeLeft: 25 * 60,
    isRunning: false,
    isSession: true,
  };
  
  const timerReducer = (state = initialState, action) => {
    switch (action.type) {
      case INCREMENT_BREAK:
        return {
          //on compte jusqu'a soixante
          ...state,
          breakLength: Math.min(60, state.breakLength + 1),
        };
      case DECREMENT_BREAK:
        return {
          // on fait le decompte jusqu'a un minimum
          ...state,
          breakLength: Math.max(1, state.breakLength - 1),
        };
      case INCREMENT_SESSION:
        return {
          ...state,
          sessionLength: Math.min(60, state.sessionLength + 1),
          timeLeft: (state.sessionLength + 1) * 60,
        };
      case DECREMENT_SESSION:
        return {
          ...state,
          sessionLength: Math.max(1, state.sessionLength - 1),
          timeLeft: (state.sessionLength - 1) * 60,
        };
      case START_STOP:
        return {
          ...state,
          isRunning: !state.isRunning,
        };
      case RESET:
        return initialState;
      case TICK:
        return {
          ...state,
          timeLeft: state.timeLeft - 1,
        };
      case SWITCH_SESSION:
        return {
          ...state,
          isSession: !state.isSession,
          timeLeft: !state.isSession ? state.sessionLength * 60 : state.breakLength * 60,
        };
      default:
        return state;
    }
  };
  
  export default timerReducer;