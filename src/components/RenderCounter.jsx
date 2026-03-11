import { useRef, useState } from 'react'

function RenderCounter() {
  const renderCount = useRef(0)
  const [value, setValue] = useState('')

  renderCount.current += 1

  return (
    <section className="demo-card">
      <h2>2. Render Counter</h2>
      <p>This component tracks how many times it has rendered.</p>
      <div className="demo-stack">
        <input
          type="text"
          value={value}
          placeholder="Type to re-render"
          onChange={(event) => setValue(event.target.value)}
        />
        <p>
          Render count: <strong>{renderCount.current}</strong>
        </p>
      </div>
    </section>
  )
}

export default RenderCounter
