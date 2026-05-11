function Contact() {
  return (
    <div className="container">
      <div className="contact-card">
        <h1>Contact Me 💌</h1>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact