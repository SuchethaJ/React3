import { useRef } from 'react'

function FocusInput() {
  const inputRef = useRef(null)

  const handleFocus = () => {
    inputRef.current?.focus()
  }

  return (
    <section className="demo-card">
      {/* <h2>1. Focus Input</h2> */}
      {/* <p>Click the button to move focus to the input using a ref.</p> */}
      <div className="demo-row">
        <input ref={inputRef} type="text" placeholder="Focus me" />
        <button onClick={handleFocus}>Focus Input</button>
      </div>
     </section>
  )
}

export default FocusInput
