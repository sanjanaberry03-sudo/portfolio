function Skills() {
   const skills = [
  "Java",
  "JavaScript",
  "Python",
  "HTML",
  "CSS",
  "React.js",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub",
  "ESP32",
  "Arduino",
  "Embedded C/C++",
  "DSA",
  "OOP",
];
  

  return (
    <section id="skills" style={styles.section}>
      <h2 style={styles.heading}>Skills</h2>

      <div style={styles.container}>
        {skills.map((skill, index) => (
          <div key={index} style={styles.card}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 50px",
    backgroundColor: "#f5f5f5",
    textAlign: "center",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "40px",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
  },

  card: {
    backgroundColor: "white",
    padding: "15px 30px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default Skills;