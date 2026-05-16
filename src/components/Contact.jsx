function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.heading}>Contact Me</h2>

      <p style={styles.text}>
        Feel free to connect with me for opportunities, collaborations or
        projects.
      </p>

      <div style={styles.links}>
  <a
    href="mailto:sanjanaberry03@gmail.com"
    style={styles.link}
  >
    Email
  </a>

  <a
    href="https://github.com/sanjanaberry03-sudo"
    target="_blank"
    rel="noopener noreferrer"
    style={styles.link}
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/sanjana-berry-780ba3323"
    target="_blank"
    rel="noopener noreferrer"
    style={styles.link}
  >
    LinkedIn
  </a>
</div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 50px",
    backgroundColor: "#111",
    color: "white",
    textAlign: "center",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "20px",
  },

  text: {
    marginBottom: "30px",
    color: "#ccc",
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  link: {
    color: "#00bcd4",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Contact;