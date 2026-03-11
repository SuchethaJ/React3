import { useReducer } from 'react'

const initialState = {
  values: {
    fullName: '',
    phone: '',
    city: '',
  },
  errors: {},
  isSubmitting: false,
  submitted: false,
}

function validate(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }

  if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = 'Phone must be 10 digits.'
  }

  if (!values.city.trim()) {
    errors.city = 'City is required.'
  }

  return errors
}

function reducer(state, action) {
  switch (action.type) {
    case 'CHANGE_FIELD':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: '' },
        submitted: false,
      }
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, submitted: false }
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, errors: action.errors, submitted: false }
    case 'SUBMIT_SUCCESS':
      return { ...state, isSubmitting: false, errors: {}, submitted: true }
    default:
      return state
  }
}

function FormStateManager() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const handleChange = (event) => {
    dispatch({
      type: 'CHANGE_FIELD',
      field: event.target.name,
      value: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    dispatch({ type: 'SUBMIT_START' })

    const errors = validate(state.values)

    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SUBMIT_ERROR', errors })
      return
    }

    await new Promise((resolve) => {
      setTimeout(resolve, 700)
    })

    dispatch({ type: 'SUBMIT_SUCCESS' })
  }

  return (
    <section className="demo-card">
      <h2>5. Form State Manager using useReducer</h2>
      <p>One reducer handles multiple inputs, validation, and submit state.</p>

      <form className="demo-stack" onSubmit={handleSubmit}>
        <div className="field-group">
          <input
            name="fullName"
            type="text"
            placeholder="Full name"
            value={state.values.fullName}
            onChange={handleChange}
          />
          {state.errors.fullName ? <span className="field-error">{state.errors.fullName}</span> : null}
        </div>

        <div className="field-group">
          <input
            name="phone"
            type="text"
            placeholder="Phone number"
            value={state.values.phone}
            onChange={handleChange}
          />
          {state.errors.phone ? <span className="field-error">{state.errors.phone}</span> : null}
        </div>

        <div className="field-group">
          <input
            name="city"
            type="text"
            placeholder="City"
            value={state.values.city}
            onChange={handleChange}
          />
          {state.errors.city ? <span className="field-error">{state.errors.city}</span> : null}
        </div>

        <button type="submit" disabled={state.isSubmitting}>
          {state.isSubmitting ? 'Submitting...' : 'Submit Form'}
        </button>
      </form>

      {state.submitted ? <p className="status-ok">Form submitted successfully.</p> : null}
    </section>
  )
}

export default FormStateManager
