function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Sanjana</h2>

      <ul style={styles.list}>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Contact</li>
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
};

export default Navbar;