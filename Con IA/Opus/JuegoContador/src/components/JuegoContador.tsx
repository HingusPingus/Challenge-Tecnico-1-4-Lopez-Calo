import { useState, useRef, useCallback, useEffect } from 'react'
import './JuegoContador.css'

type GamePhase = 'idle' | 'countdown' | 'playing' | 'finished'

const COUNTDOWN_MESSAGES = ['Preparados', 'Listos', '¡Ya!']
const GAME_DURATION = 5

function JuegoContador() {
  const [phase, setPhase] = useState<GamePhase>('idle')
  const [countdownIndex, setCountdownIndex] = useState(0)
  const [clicks, setClicks] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [maxScore, setMaxScore] = useState(0)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (countdownRef.current) {
      clearTimeout(countdownRef.current)
      countdownRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  const startGame = useCallback(() => {
    clearTimers()
    setClicks(0)
    setTimeLeft(GAME_DURATION)
    setPhase('countdown')
    setCountdownIndex(0)

    // "Preparados" -> 1s -> "Listos" -> 1s -> "¡Ya!" -> 1s -> start playing
    countdownRef.current = setTimeout(() => {
      setCountdownIndex(1)
      countdownRef.current = setTimeout(() => {
        setCountdownIndex(2)
        countdownRef.current = setTimeout(() => {
          setPhase('playing')
          setTimeLeft(GAME_DURATION)

          timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
              if (prev <= 1) {
                clearTimers()
                setPhase('finished')
                return 0
              }
              return prev - 1
            })
          }, 1000)
        }, 1000)
      }, 1000)
    }, 1000)
  }, [clearTimers])

  useEffect(() => {
    if (phase === 'finished') {
      setMaxScore(prev => Math.max(prev, clicks))
    }
  }, [phase, clicks])

  const handleClick = useCallback(() => {
    setClicks(prev => prev + 1)
  }, [])

  const isStartDisabled = phase !== 'idle' && phase !== 'finished'
  const isClickDisabled = phase !== 'playing'

  return (
    <div className="game-container">
      <h1 className="game-title">🎯 JuegoContador</h1>

      <div className="score-board">
        <div className="score-item max-score">
          <span className="score-label">Puntaje Máximo</span>
          <span className="score-value">🏆 {maxScore}</span>
        </div>
      </div>

      {phase === 'countdown' && (
        <div className="countdown-display">
          <span className="countdown-text">{COUNTDOWN_MESSAGES[countdownIndex]}</span>
        </div>
      )}

      {phase === 'playing' && (
        <div className="game-info">
          <div className="info-item">
            <span className="info-label">Tiempo restante</span>
            <span className={`info-value timer ${timeLeft <= 2 ? 'timer-warning' : ''}`}>
              {timeLeft}s
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Clicks</span>
            <span className="info-value clicks-count">{clicks}</span>
          </div>
        </div>
      )}

      {phase === 'finished' && (
        <div className="result-display">
          <p className="result-text">
            ¡Tiempo! Hiciste <strong>{clicks}</strong> clicks
          </p>
          {clicks >= maxScore && clicks > 0 && (
            <p className="new-record">🎉 ¡Nuevo récord!</p>
          )}
        </div>
      )}

      {phase === 'idle' && (
        <div className="welcome-message">
          <p>Presioná <strong>Iniciar</strong> y clickeá el área la mayor cantidad de veces en {GAME_DURATION} segundos.</p>
        </div>
      )}

      <button
        className="btn btn-start"
        onClick={startGame}
        disabled={isStartDisabled}
      >
        {phase === 'finished' ? 'Jugar de nuevo' : 'Iniciar'}
      </button>

      <div
        className={`click-area ${phase === 'playing' ? 'click-area-active' : ''} ${isClickDisabled ? 'click-area-disabled' : ''}`}
        onClick={isClickDisabled ? undefined : handleClick}
        role="button"
        tabIndex={isClickDisabled ? -1 : 0}
        onKeyDown={isClickDisabled ? undefined : (e) => { if (e.key === ' ' || e.key === 'Enter') handleClick() }}
      >
        {phase === 'playing'
          ? `¡Click! (${clicks})`
          : phase === 'countdown'
            ? '...'
            : phase === 'finished'
              ? `${clicks} clicks`
              : '¡Click!'}
      </div>
    </div>
  )
}

export default JuegoContador
