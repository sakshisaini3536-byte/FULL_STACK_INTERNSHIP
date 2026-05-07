import { useState } from 'react'

function AddStudent({ onAddStudent }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [course, setCourse] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (name.trim() === '' || age === '' || course.trim() === '') {
      return
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      course: course.trim(),
      rating: 0,
    }

    console.log('AddStudent component created student:', newStudent)
    onAddStudent(newStudent)

    setName('')
    setAge('')
    setCourse('')
  }

  return (
    <section className="task-card">
      <h2>Task 4: Sibling to Sibling Indirect</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Student name"
        />
        <input
          type="number"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          placeholder="Age"
        />
        <input
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          placeholder="Course"
        />
        <button type="submit">Add Student</button>
      </form>
    </section>
  )
}

export default AddStudent
