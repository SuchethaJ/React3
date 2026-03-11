import { useEffect, useRef, useState } from 'react'

function TimerComponent() {
  const intervalRef = useRef(null)
  const [seconds, setSeconds] = useState(0)

  const startTimer = () => {
    if (intervalRef.current != null) {
      return
    }

    intervalRef.current = setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1)
    }, 1000)
  }

  const stopTimer = () => {
    if (intervalRef.current == null) {
      return
    }

    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const resetTimer = () => {
    stopTimer()
    setSeconds(0)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current != null) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return (
    <section className="demo-card">
      <h2>5. Timer Component</h2>
      <p className="timer-value">{seconds}s</p>
      <div className="demo-row">
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </section>
  )
}

export default TimerComponent
