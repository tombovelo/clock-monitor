import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  startStop, 
  reset, 
  tick, 
  switchSession, 
  incrementBreak, 
  decrementBreak, 
  incrementSession, 
  decrementSession 
} from '../redux/timerAction';
import '../styles/styles.scss';

const PomodoroClock = () => {
  const {
    breakLength,
    sessionLength,
    timeLeft,
    isRunning,
    isSession,
  } = useSelector((state) => state);

  const dispatch = useDispatch();
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const [isAudioReady, setIsAudioReady] = useState(false);

  // Solution complète pour le préchargement audio
  useEffect(() => {

    const audio = audioRef.current;
    
    const handleCanPlay = () => {
      setIsAudioReady(true);
      // Force le navigateur à charger l'audio
      audio.play().then(() => {
        audio.pause();
        audio.currentTime = 0;
      }).catch(e => console.log("Préchargement audio:", e));
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.load();

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
    };
  }, []);

  // Version ultra-fiable pour jouer le son
  const playBeepSound = useCallback(() => {
    
    if (!isAudioReady) return;

    const audio = audioRef.current;
    audio.currentTime = 0;
    
    // Solution garantie pour contourner les restrictions des navigateurs
    const playWithFallback = () => {
      const promise = audio.play();
      
      if (promise !== undefined) {
        promise.catch(err => {
          // Solution magique pour Firefox/Chrome
          audio.muted = true;
          audio.play()
            .then(() => {
              audio.muted = false;
              audio.play();
            })
            .catch(e => console.log("Fallback error:", e));
        });
      }
    };

    playWithFallback();
  }, [isAudioReady]);

  // Gestion parfaite du minuteur
  useEffect(() => {
    if (!isRunning) {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      if (timeLeft === 0) {
        clearInterval(timerRef.current);
        playBeepSound();
        setTimeout(() => dispatch(switchSession()), 100); // Petit délai pour garantir le son
      } else {
        dispatch(tick());
      }
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft, dispatch, playBeepSound]);

  const handleReset = () => {
    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0;
    dispatch(reset());
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="pomodoro-clock" id="pomodoro-clock">
      <h1 id="timer-label">{isSession ? 'Session' : 'Break'}</h1>
      <div id="time-left">{formatTime(timeLeft)}</div>

      <div className="length-controls">
        <div id="break-label">Break Length</div>
        <button 
          id="break-decrement" 
          onClick={() => dispatch(decrementBreak())}
          disabled={breakLength <= 1 || isRunning}
        >
          -
        </button>
        <div id="break-length">{breakLength}</div>
        <button 
          id="break-increment" 
          onClick={() => dispatch(incrementBreak())}
          disabled={breakLength >= 60 || isRunning}
        >
          +
        </button>

        <div id="session-label">Session Length</div>
        <button 
          id="session-decrement" 
          onClick={() => dispatch(decrementSession())}
          disabled={sessionLength <= 1 || isRunning}
        >
          -
        </button>
        <div id="session-length">{sessionLength}</div>
        <button 
          id="session-increment" 
          onClick={() => dispatch(incrementSession())}
          disabled={sessionLength >= 60 || isRunning}
        >
          +
        </button>
      </div>

      <div className="timer-controls">
        <button id="start_stop" onClick={() => dispatch(startStop())}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button id="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <audio
        id="beep"
        ref={audioRef}
        src="https://raw.githubusercontent.com/freeCodeCamp/cdn/master/build/testable-projects-fcc/audio/BeepSound.wav"
        preload="auto"
      />
    </div>
  );
};

export default PomodoroClock;