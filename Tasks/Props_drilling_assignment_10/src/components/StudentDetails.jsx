function StudentDetails({ student, onRateStudent }) {
  function sendRating(rating) {
    console.log('StudentDetails sends rating upward:', rating)
    onRateStudent(student.id, rating)
  }

  return (
    <div className="details">
      <p>
        <strong>Course:</strong> {student.course}
      </p>
      <p>
        <strong>Current Rating:</strong> {student.rating || 'Not rated'}
      </p>
      <div className="rating-row">
        <button type="button" onClick={() => sendRating(1)}>1</button>
        <button type="button" onClick={() => sendRating(2)}>2</button>
        <button type="button" onClick={() => sendRating(3)}>3</button>
        <button type="button" onClick={() => sendRating(4)}>4</button>
        <button type="button" onClick={() => sendRating(5)}>5</button>
      </div>
    </div>
  )
}

export default StudentDetails
