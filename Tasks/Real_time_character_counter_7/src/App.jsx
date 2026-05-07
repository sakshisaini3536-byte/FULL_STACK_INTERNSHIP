import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

const MAX_LIMIT = 180

function TextBox({ text, onTextChange, inputRef }) {
  return (
    <label className="text-box">
      <span>Write your text</span>
      <textarea
        ref={inputRef}
        value={text}
        onChange={onTextChange}
        placeholder="Type your post, caption, bio, or message here..."
      />
    </label>
  )
}

function CountCard({ title, value, note }) {
  return (
    <div className="count-card">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}

function WarningBox({ message, type }) {
  return <p className={`warning ${type}`}>{message}</p>
}

function App() {
  const [text, setText] = useState('')
  const [warning, setWarning] = useState('Start typing to analyze your text.')
  const [warningType, setWarningType] = useState('info')
  const inputRef = useRef(null)

  const characterCount = text.length
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length
  const remainingCharacters = MAX_LIMIT - characterCount
  const progressWidth = Math.min((characterCount / MAX_LIMIT) * 100, 100)

  useEffect(() => {
    inputRef.current.focus()
    console.log('Component mounted: textarea focused using useRef')
  }, [])

  useEffect(() => {
    console.log('Text updated:', text)

    if (characterCount === 0) {
      setWarning('Start typing to analyze your text.')
      setWarningType('info')
    } else if (characterCount > MAX_LIMIT) {
      setWarning(`Limit exceeded by ${characterCount - MAX_LIMIT} characters.`)
      setWarningType('danger')
    } else if (remainingCharacters <= 20) {
      setWarning(`Warning: only ${remainingCharacters} characters left.`)
      setWarningType('alert')
    } else {
      setWarning('Text is within the safe character limit.')
      setWarningType('success')
    }
  }, [text, characterCount, remainingCharacters])

  const handleTextChange = useCallback((event) => {
    setText(event.target.value)
  }, [])

  const clearText = useCallback(() => {
    setText('')
    inputRef.current.focus()
    console.log('Text cleared using useCallback')
  }, [])

  return (
    <main className="app-shell">
      <section className="analyzer-panel">
        <div className="header-row">
          <div>
            <p className="eyebrow">Task 3</p>
            <h1>Real-Time Character Counter & Text Analyzer App</h1>
            <p className="intro">
              Type text and instantly track characters, words, remaining limit, and warnings.
            </p>
          </div>

          <button type="button" onClick={clearText}>
            Clear
          </button>
        </div>

        <TextBox text={text} onTextChange={handleTextChange} inputRef={inputRef} />

        <div className="progress-bar">
          <span style={{ width: `${progressWidth}%` }}></span>
        </div>

        <WarningBox message={warning} type={warningType} />

        <section className="cards">
          <CountCard title="Characters" value={characterCount} note={`Limit: ${MAX_LIMIT}`} />
          <CountCard title="Words" value={wordCount} note="Live word count" />
          <CountCard title="Remaining" value={remainingCharacters} note="Characters left" />
        </section>

        <section className="flow-section">
          <h2>Hook Flow</h2>
          <p>useState stores text and warning data.</p>
          <p>useRef focuses the textarea when the page loads.</p>
          <p>useEffect updates warnings whenever text changes.</p>
          <p>useCallback memoizes input and clear functions.</p>
          <p>Props pass data from App to TextBox, CountCard, and WarningBox.</p>
        </section>
      </section>
    </main>
  )
}

export default App
