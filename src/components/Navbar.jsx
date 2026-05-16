function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Sanjana</h2>

     <ul style={styles.list}>
  <li>
    <a href="#home" style={styles.link}>Home</a>
  </li>

  <li>
    <a href="#about" style={styles.link}>About</a>
  </li>

  <li>
    <a href="#skills" style={styles.link}>Skills</a>
  </li>

  <li>
    <a href="#projects" style={styles.link}>Projects</a>
  </li>

  <li>
    <a href="#contact" style={styles.link}>Contact</a>
  </li>
</ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    backgroundColor: "#111",
    color: "white",
    position: "fixed",
    width: "100%",
    top: 0,
  },

  logo: {
    color: "#00bcd4",
  },

  list: {
    display: "flex",
    gap: "30px",
    listStyle: "none",
    cursor: "pointer",
  },

  link: {
  textDecoration: "none",
  color: "white",
},

};

export default Navbar;