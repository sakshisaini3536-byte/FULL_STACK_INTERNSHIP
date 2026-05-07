import StudentDetails from './StudentDetails.jsx'

function StudentItem({ student, name, age, onStudentSelect, onRateStudent }) {
  function handleSelect() {
    console.log('StudentItem selected student:', student)
    onStudentSelect(student)
  }

  return (
    <article className="student-item">
      <div className="student-top">
        <div>
          <h3>{name}</h3>
          <p>Age: {age}</p>
        </div>
        <button type="button" onClick={handleSelect}>
          Select
        </button>
      </div>

      <StudentDetails student={student} onRateStudent={onRateStudent} />
    </article>
  )
}

export default StudentItem
