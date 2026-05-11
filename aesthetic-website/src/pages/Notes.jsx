function Notes() {
  return (
    <div className="container">
      <div className="notes-card">
        <h1>Study Notes 📝</h1>

        <textarea
          placeholder="Write your study notes here..."
        ></textarea>

        <button>Save Notes</button>
      </div>

      <div className="motivation-card">
        <h2>Daily Motivation 🌸</h2>

        <p>
          Small progress every day is still progress.
        </p>

        <p>
          Stay focused and trust your learning journey.
        </p>
      </div>
    </div>
  )
}

export default Notes