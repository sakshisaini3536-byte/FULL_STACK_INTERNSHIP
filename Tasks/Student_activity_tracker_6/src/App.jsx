import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function StudentCard({ student, position }) {
  return (
    <li className="student-card">
      <span className="student-number">{position + 1}</span>
      <span className="student-name">{student}</span>
    </li>
  )
}

function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="empty-message">No students added yet.</p>
  }

  return (
    <ul className="student-list">
      {students.map((student, index) => (
        <StudentCard key={`${student}-${index}`} student={student} position={index} />
      ))}
    </ul>
  )
}

function App() {
  const [students, setStudents] = useState([])
  const [studentCount, setStudentCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
    console.log('Component mounted: input focused using useRef')
  }, [])

  useEffect(() => {
    setStudentCount(students.length)
    console.log('Student list updated:', students)
  }, [students])

  const handleInputChange = useCallback((event) => {
    setInputValue(event.target.value)
  }, [])

  const addStudent = useCallback(() => {
    const studentName = inputRef.current.value.trim()

    if (studentName === '') {
      inputRef.current.focus()
      return
    }

    setStudents((oldStudents) => [...oldStudents, studentName])
    setInputValue('')
    inputRef.current.value = ''
    inputRef.current.focus()

    console.log('Student added using useCallback:', studentName)
  }, [])

  const clearStudents = useCallback(() => {
    setStudents([])
    setInputValue('')
    inputRef.current.value = ''
    inputRef.current.focus()
    console.log('All students cleared')
  }, [])

  return (
    <main className="app-shell">
      <section className="tracker-panel">
        <div className="header">
          <p className="eyebrow">React hooks task</p>
          <h1>Student Activity Tracker App</h1>
          <p className="summary">
            Type a student name, add it to the list, and watch the total count update.
          </p>
        </div>

        <section className="input-row">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                addStudent()
              }
            }}
            placeholder="Enter student name"
          />

          <button type="button" onClick={addStudent}>
            Add Student
          </button>

          <button type="button" className="secondary-btn" onClick={clearStudents}>
            Clear
          </button>
        </section>

        <section className="count-card">
          <span>Total Students</span>
          <strong>{studentCount}</strong>
        </section>

        <section className="list-section">
          <h2>Student List</h2>
          <StudentList students={students} />
        </section>

        <section className="flow-section">
          <h2>Complete Flow Diagram</h2>
          <div className="flow">
            <span>App</span>
            <span>StudentList</span>
            <span>StudentCard</span>
          </div>
          <p>
            App manages state and refs. StudentList receives students using props.
            StudentCard receives each student using props.
          </p>
        </section>

        <section className="notes-section">
          <h2>Hook Flow</h2>
          <p>useRef focuses and clears the input.</p>
          <p>useState stores students, count, and input changes.</p>
          <p>useCallback memoizes add, clear, and input handler functions.</p>
          <p>useEffect updates total count whenever students change.</p>
        </section>
      </section>
    </main>
  )
}

export default App
