import { useRef } from 'react'

function ScrollToSection() {
  const sectionRef = useRef(null)

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="demo-card">
      <h2>4. Scroll To Section</h2>
      <p>Use the button to jump to the highlighted section below.</p>
      <button onClick={handleScroll}>Scroll To Target</button>

      <div className="scroll-space">
        <p>Keep scrolling to find the target section, or use the button.</p>
      </div>

      <div ref={sectionRef} className="target-section">
        <h3>Target Section</h3>
        <p>This section was reached with <code>ref.current.scrollIntoView()</code>.</p>
      </div>
    </section>
  )
}

export default ScrollToSection
