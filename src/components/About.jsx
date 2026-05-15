function About() {
  return (
    <section style={styles.about}>
      <h2>About Me</h2>

      <p>
        I am an Electronics and Communication Engineering student interested in
        embedded systems, robotics, and full-stack web development.
      </p>
    </section>
  );
}

const styles = {
  about: {
    padding: "80px 50px",
    textAlign: "center",
  },
};

export default About;