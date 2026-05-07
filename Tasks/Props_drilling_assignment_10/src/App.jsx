import { useState } from 'react'
import AddStudent from './components/AddStudent.jsx'
import DisplayMessage from './components/DisplayMessage.jsx'
import StudentList from './components/StudentList.jsx'
import './App.css'

const initialStudents = [
  { id: 1, name: 'Rahul', age: 20, course: 'React', rating: 0 },
  { id: 2, name: 'Priya', age: 21, course: 'JavaScript', rating: 0 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [message, setMessage] = useState('No student selected yet.')

  const firstStudent = students[0]

  function handleStudentSelect(student) {
    console.log('Task 3: StudentItem sent data back to App:', student)
    setSelectedStudent(student)
    setMessage(`${student.name} was selected from StudentItem.`)
  }

  function handleAddStudent(newStudent) {
    console.log('Task 4: AddStudent sent new student to App:', newStudent)
    setStudents((oldStudents) => [...oldStudents, newStudent])
    setMessage(`${newStudent.name} was added and passed to StudentList.`)
  }

  function handleRating(studentId, rating) {
    console.log('Task 6: StudentDetails sent rating to App:', { studentId, rating })

    setStudents((oldStudents) =>
      oldStudents.map((student) =>
        student.id === studentId ? { ...student, rating } : student,
      ),
    )

    setMessage(`Rating ${rating} was received from StudentDetails.`)
  }

  const customMessageComponent = (
    <strong>
      Task 5: This component was created in App and rendered inside DisplayMessage.
    </strong>
  )

  return (
    <main className="app-shell">
      <section className="panel">
        <header className="header">
          <p className="eyebrow">React assignment</p>
          <h1>Props Drilling Hands-On Assignment</h1>
          <p>
            Practice parent to child props, grandchild props, callbacks, sibling communication,
            and passing components as props.
          </p>
        </header>

        <section className="task-card">
          <h2>Task 1: Basic Props</h2>
          <p>
            App passes name and age directly to StudentItem through StudentList.
          </p>
          <p className="highlight">
            Name: {firstStudent.name} | Age: {firstStudent.age}
          </p>
        </section>

        <AddStudent onAddStudent={handleAddStudent} />

        <StudentList
          students={students}
          onStudentSelect={handleStudentSelect}
          onRateStudent={handleRating}
        />

        <DisplayMessage message={message} customComponent={customMessageComponent} />

        {selectedStudent && (
          <section className="task-card">
            <h2>Selected Student From Child</h2>
            <p>
              {selectedStudent.name}, age {selectedStudent.age}, course {selectedStudent.course}
            </p>
          </section>
        )}

        <section className="diagram">
          <h2>Props Drilling Diagram</h2>
          <div className="flow">
            <span>App</span>
            <span>StudentList</span>
            <span>StudentItem</span>
            <span>StudentDetails</span>
          </div>
          <p>Data goes downward using props. Events and rating go upward using callback props.</p>
        </section>

        <section className="task-card">
          <h2>Data Flow Explanation</h2>
          <p>Task 1: App passes basic values like name and age down to child components.</p>
          <p>Task 2: App passes a full student object through StudentList and StudentItem to StudentDetails.</p>
          <p>Task 3: StudentItem calls onStudentSelect to send clicked student data back to App.</p>
          <p>Task 4: AddStudent sends new student data to App, then App updates StudentList.</p>
          <p>Task 5: App passes a React component into DisplayMessage as a prop.</p>
          <p>Task 6: StudentDetails sends rating back to App through StudentItem and StudentList callbacks.</p>
        </section>
      </section>
    </main>
  )
}

export default App
