function DisplayMessage({ message, customComponent }) {
  return (
    <section className="task-card">
      <h2>Task 5: Passing Components as Props</h2>
      <p>{message}</p>
      <div className="component-box">{customComponent}</div>
    </section>
  )
}

export default DisplayMessage
