import { useReducer } from 'react'

const initialState = {
  email: '',
  password: '',
  loading: false,
  error: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'update_field':
      return { ...state, [action.field]: action.value }
    case 'login_start':
      return { ...state, loading: true, error: '' }
    case 'login_success':
      return { ...state, loading: false, error: '' }
    case 'login_error':
      return { ...state, loading: false, error: action.message }
    default:
      return state
  }
}

function LoginFormReducer() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const handleChange = (event) => {
    dispatch({
      type: 'update_field',
      field: event.target.name,
      value: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    dispatch({ type: 'login_start' })

    await new Promise((resolve) => {
      setTimeout(resolve, 900)
    })

    if (!state.email.includes('@') || state.password.length < 6) {
      dispatch({
        type: 'login_error',
        message: 'Use a valid email and a password with at least 6 characters.',
      })
      return
    }

    dispatch({ type: 'login_success' })
  }

  return (
    <section className="demo-card">
      <h2>2. Login Form using useReducer</h2>
      <p>One reducer manages email, password, loading, and validation errors.</p>
      <form className="demo-stack" onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={state.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={state.password}
          onChange={handleChange}
        />
        <button type="submit" disabled={state.loading}>
          {state.loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      {state.error ? <p className="status-error">{state.error}</p> : <p className="status-ok">Ready to submit.</p>}
    </section>
  )
}

export default LoginFormReducer
