function Hero() {
  return (
    <section id="home" style={styles.hero}>
      <p style={styles.smallText}>WELCOME TO MY PORTFOLIO</p>

      <h1>Hello, I'm Sanjana</h1>

      <p style={styles.description}>
        ECE student passionate about Embedded Systems, Robotics and Web
        Development
      </p>

     <div style={styles.buttons}>
  <a href="#projects">
    <button style={styles.primaryButton}>View Projects</button>
  </a>

  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button style={styles.secondaryButton}>View Resume</button>
  </a>
</div>
    </section>
  );
}

const styles = {
  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
    color: "white",
    textAlign: "center",
    padding: "20px",
  },

  smallText: {
    color: "#00bcd4",
    marginBottom: "15px",
    letterSpacing: "2px",
  },

  description: {
    marginTop: "20px",
    maxWidth: "600px",
    lineHeight: "1.6",
    fontSize: "18px",
  },

  buttons: {
    display: "flex",
    gap: "20px",
    marginTop: "30px",
  },

  primaryButton: {
    padding: "12px 24px",
    border: "none",
    backgroundColor: "#00bcd4",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },

  secondaryButton: {
    padding: "12px 24px",
    border: "1px solid white",
    backgroundColor: "transparent",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Hero;