import { useEffect, useRef, useState } from 'react';

const GAME_DURATION_MS = 5000;
const COUNTDOWN_MESSAGES = ['Preparados', 'Listos', 'Ya'];

function formatTime(milliseconds) {
  return (milliseconds / 1000).toFixed(1);
}

export default function App() {
  const [phase, setPhase] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('Presiona iniciar para jugar');
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_MS);
  const countdownTimerRef = useRef(null);
  const gameTimerRef = useRef(null);
  const currentScoreRef = useRef(0);

  useEffect(() => {
    return () => {
      window.clearInterval(countdownTimerRef.current);
      window.clearInterval(gameTimerRef.current);
    };
  }, []);

  useEffect(() => {
    currentScoreRef.current = currentScore;
  }, [currentScore]);

  const finishRound = (finalScore) => {
    window.clearInterval(gameTimerRef.current);
    gameTimerRef.current = null;
    setTimeLeft(0);
    if (finalScore > highScore) {
      setHighScore(finalScore);
      setStatusMessage('Nuevo puntaje máximo');
    } else {
      setStatusMessage('Tiempo terminado, intenta de nuevo');
    }
    setPhase('idle');
  };

  const startRound = () => {
    const deadline = Date.now() + GAME_DURATION_MS;

    setPhase('playing');
    setStatusMessage('Ya');
    setTimeLeft(GAME_DURATION_MS);

    gameTimerRef.current = window.setInterval(() => {
      const remaining = Math.max(deadline - Date.now(), 0);

      setTimeLeft(remaining);

      if (remaining === 0) {
        finishRound(currentScoreRef.current);
      }
    }, 100);
  };

  const handleStart = () => {
    if (phase !== 'idle') {
      return;
    }

    window.clearInterval(countdownTimerRef.current);
    window.clearInterval(gameTimerRef.current);

    setCurrentScore(0);
    currentScoreRef.current = 0;
    setTimeLeft(GAME_DURATION_MS);
    setPhase('countdown');
    setStatusMessage(COUNTDOWN_MESSAGES[0]);

    let countdownIndex = 0;

    countdownTimerRef.current = window.setInterval(() => {
      countdownIndex += 1;

      if (countdownIndex < COUNTDOWN_MESSAGES.length - 1) {
        setStatusMessage(COUNTDOWN_MESSAGES[countdownIndex]);
        return;
      }

      setStatusMessage(COUNTDOWN_MESSAGES[COUNTDOWN_MESSAGES.length - 1]);
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
      startRound();
    }, 1000);
  };

  const handleCountClick = () => {
    if (phase !== 'playing') {
      return;
    }

    setCurrentScore((previousScore) => previousScore + 1);
  };

  const handleCountAreaKeyDown = (event) => {
    if (!isPlaying) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCountClick();
    }
  };

  const isPlaying = phase === 'playing';
  const isCountdown = phase === 'countdown';

  return (
    <main className="app-shell">
      <section className="game-card">
        <p className="eyebrow">Challenge React</p>
        <h1>JuegoContador</h1>
        <p className="description">
          Tienes una sola misión: sumar la mayor cantidad de clicks posible en 5 segundos.
        </p>

        <div className="score-grid" aria-label="Resumen del juego">
          <article className="score-panel accent">
            <span className="score-label">Puntaje máximo</span>
            <strong className="score-value">{highScore}</strong>
          </article>

          <article className="score-panel">
            <span className="score-label">Puntaje actual</span>
            <strong className="score-value">{currentScore}</strong>
          </article>

          <article className="score-panel">
            <span className="score-label">Tiempo restante</span>
            <strong className="score-value">{formatTime(timeLeft)}s</strong>
          </article>
        </div>

        <div className={`status-banner ${phase}`} role="status" aria-live="polite">
          {statusMessage}
        </div>

        <div className="button-row">
          <button type="button" className="primary-button" onClick={handleStart} disabled={phase !== 'idle'}>
            {isCountdown ? 'Preparando...' : 'Iniciar juego'}
          </button>
        </div>

        <div
          className={`click-area ${isPlaying ? 'active' : 'inactive'}`}
          role="button"
          tabIndex={isPlaying ? 0 : -1}
          aria-disabled={!isPlaying}
          aria-label={isPlaying ? 'Area de juego activa para sumar clicks' : 'Area de juego inactiva'}
          onClick={handleCountClick}
          onKeyDown={handleCountAreaKeyDown}
        >
          <span className="click-area-label">{isPlaying ? 'Haz click aqui' : 'Area de juego'}</span>
          <strong className="click-area-value">{isPlaying ? 'CLICK CLICK CLICK' : 'Espera la señal'}</strong>
        </div>

        <p className="helper-text">
          {isPlaying
            ? 'El area está activa. Haz la mayor cantidad de clicks posible.'
            : 'Cuando aparezca “Ya”, el area de juego se habilitará durante 5 segundos.'}
        </p>
      </section>
    </main>
  );
}