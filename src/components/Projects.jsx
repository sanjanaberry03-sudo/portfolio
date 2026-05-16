function Projects() {
  const projectData = [
    {
      title: "Voice-Driven Robot with Visual Display",
      description:
        "A voice-controlled robotic system built using ESP32 and Arduino with UART communication, motor control, TFT display integration and real-time visual feedback.",
      tech: "ESP32, Arduino, Embedded C/C++, IoT",
    },

    {
      title: "Personal Portfolio Website",
      description:
        "A responsive React-based portfolio website showcasing projects, technical skills and development journey with reusable UI components.",
      tech: "React.js, JavaScript, HTML, CSS",
    },

    {
      title: "Algorithm Practice & Problem Solving",
      description:
        "Solved data structures and algorithm problems involving arrays, linked lists, recursion and sorting algorithms using Java.",
      tech: "Java, DSA",
    },
  ];

  return (
    <section id="projects" style={styles.section}>
      <h2 style={styles.heading}>Projects</h2>

      <div style={styles.container}>
        {projectData.map((project, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.title}>{project.title}</h3>

            <p style={styles.description}>{project.description}</p>

            <p style={styles.tech}>{project.tech}</p>

            <button style={styles.button}>View Project</button>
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
    fontSize: "36px",
    marginBottom: "50px",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  card: {
    cursor: "pointer",
    width: "340px",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "left",
    transition: "0.3s",
  },

  title: {
    fontSize: "22px",
    marginBottom: "15px",
  },

  description: {
    lineHeight: "1.7",
    color: "#555",
    minHeight: "120px",
  },

  tech: {
    marginTop: "20px",
    fontWeight: "bold",
    color: "#00bcd4",
  },

  button: {
   
  marginTop: "25px",
  padding: "12px 22px",
  border: "none",
  backgroundColor: "#00bcd4",
  color: "white",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "bold",
},
  };


export default Projects;