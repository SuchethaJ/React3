
import { useEffect, useRef, useState } from 'react'

function ClickOutsideDetector() {
  const modalRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!modalRef.current?.contains(event.target)) {
        setIsOpen(false)
       }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  return (
    <section className="demo-card">
      <h2>3. Click Outside Detector</h2>
      <p>Open the modal, then click anywhere outside it to close it.</p>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen ? (
        <div className="modal-backdrop">
          <div ref={modalRef} className="modal-card">
            <h3>Modal</h3>
            <p>Click outside this box to close it.</p>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default ClickOutsideDetector
