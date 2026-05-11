function Profile() {
  return (
    <div className="container">

      <div className="profile-card">

        <img
          src="https://i.pinimg.com/736x/64/7d/8c/647d8c4a0f7fd6b09d68f0a9f0d2f8e4.jpg"
          alt="profile"
          className="profile-image"
        />

        <h1>Tiara Study Planner 🌸</h1>

        <p className="profile-role">
          Student Productivity Website
        </p>

        <p className="profile-desc">
          Website aesthetic modern yang membantu
          pelajar mengatur kegiatan belajar,
          membuat catatan pembelajaran,
          dan meningkatkan produktivitas.
        </p>

        <div className="profile-info">

          <div className="info-box">
            <h2>4+</h2>
            <p>Routes</p>
          </div>

          <div className="info-box">
            <h2>React</h2>
            <p>Framework</p>
          </div>

          <div className="info-box">
            <h2>Modern</h2>
            <p>UI Design</p>
          </div>

        </div>

        <button className="profile-btn">
          Explore More
        </button>

      </div>

    </div>
  )
}

export default Profile