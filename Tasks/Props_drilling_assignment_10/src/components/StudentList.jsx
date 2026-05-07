import StudentItem from './StudentItem.jsx'

function StudentList({ students, onStudentSelect, onRateStudent }) {
  return (
    <section className="task-card">
      <h2>Task 2, 3, and 6: Props Drilling and Callbacks</h2>
      <div className="student-list">
        {students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            name={student.name}
            age={student.age}
            onStudentSelect={onStudentSelect}
            onRateStudent={onRateStudent}
          />
        ))}
      </div>
    </section>
  )
}

export default StudentList
