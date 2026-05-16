function About() {
  return (
    <section id="about" style={styles.about}>
      <h2>About Me</h2>

      
       <p style={styles.text}>
  I am a final-year Electronics and Communication Engineering student
  passionate about Embedded Systems, Robotics, and Full Stack Web
  Development. Currently, I am building a voice-controlled robotic
  system using ESP32 and Arduino while also exploring React and
  frontend development through hands-on projects.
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