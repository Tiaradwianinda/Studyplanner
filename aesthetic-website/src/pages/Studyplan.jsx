function StudyPlan() {
  const plans = [
    {
      title: 'React JS',
      time: '08:00 - 10:00',
    },
    {
      title: 'UI/UX Design',
      time: '11:00 - 12:30',
    },
    {
      title: 'JavaScript Practice',
      time: '14:00 - 16:00',
    },
    {
      title: 'Database Learning',
      time: '19:00 - 20:00',
    },
  ]

  return (
    <div className="container">
      <h1 className="title">Today Study Plan ✨</h1>

      <div className="plan-grid">
        {plans.map((plan, index) => (
          <div className="plan-card" key={index}>
            <h2>{plan.title}</h2>

            <p>{plan.time}</p>

            <button>Done</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StudyPlan