import { useReducer } from 'react'

const initialState = { count: 0 }

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return initialState
    default:
      return state
  }
}

function CounterReducer() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <section className="demo-card">
      <h2>1. Counter using useReducer</h2>
      <p>A classic reducer example with increment, decrement, and reset actions.</p>
      <p className="metric-value">{state.count}</p>
      <div className="demo-row">
        <button onClick={() => dispatch({ type: 'decrement' })}>Decrease</button>
        <button onClick={() => dispatch({ type: 'increment' })}>Increase</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
    </section>
  )
}

export default CounterReducer
