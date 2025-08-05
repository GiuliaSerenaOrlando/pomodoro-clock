import React, { useState, useEffect, useRef } from "react"
import "./App.css"

function App() {
  const [breakLength, setBreakLength] = useState(5)
  const [sessionLength, setSessionLength] = useState(25)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [timerLabel, setTimerLabel] = useState("Session")
  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      audioRef.current.play()
      setTimeout(() => {
        if (timerLabel === "Session") {
          setTimerLabel("Break")
          setTimeLeft(breakLength * 60)
        } else {
          setTimerLabel("Session")
          setTimeLeft(sessionLength * 60)
        }
      }, 1000)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft, timerLabel, breakLength, sessionLength])

  const formatTime = (time) => {
    const minutes = String(Math.floor(time / 60)).padStart(2, "0")
    const seconds = String(time % 60).padStart(2, "0")
    return `${minutes}:${seconds}`
  }

  const handleStartStop = () => {
    setIsRunning((prev) => !prev)
  }

  const handleReset = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setBreakLength(5)
    setSessionLength(25)
    setTimeLeft(25 * 60)
    setTimerLabel("Session")
    audioRef.current.pause()
    audioRef.current.currentTime = 0
  }

  const changeBreak = (amount) => {
    if (isRunning) return
    const newLength = breakLength + amount
    if (newLength >= 1 && newLength <= 60) {
      setBreakLength(newLength)
    }
  }

  const changeSession = (amount) => {
    if (isRunning) return
    const newLength = sessionLength + amount
    if (newLength >= 1 && newLength <= 60) {
      setSessionLength(newLength)
      setTimeLeft(newLength * 60)
    }
  }

  return (
    <div id="app">
      <h1>25 + 5 Clock</h1>
      <div className="length-controls">
        <div>
          <h2 id="break-label">Break Length</h2>
          <button id="break-decrement" onClick={() => changeBreak(-1)}>
            -
          </button>
          <span id="break-length">{breakLength}</span>
          <button id="break-increment" onClick={() => changeBreak(1)}>
            +
          </button>
        </div>
        <div>
          <h2 id="session-label">Session Length</h2>
          <button id="session-decrement" onClick={() => changeSession(-1)}>
            -
          </button>
          <span id="session-length">{sessionLength}</span>
          <button id="session-increment" onClick={() => changeSession(1)}>
            +
          </button>
        </div>
      </div>

      <div id="timer">
        <h2 id="timer-label">{timerLabel}</h2>
        <div id="time-left">{formatTime(timeLeft)}</div>
      </div>

      <div className="controls">
        <button id="start_stop" onClick={handleStartStop}>
          Start / Stop
        </button>
        <button id="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <audio
        id="beep"
        ref={audioRef}
        preload="auto"
        src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav"
      />
    </div>
  )
}

export default App
