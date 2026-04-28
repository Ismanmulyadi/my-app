export default function blog() {
return (
    <div style={styles.body}>
    <div style={styles.container}>


        {/* Card bawah */}
        <div style={styles.grid}>
        <div style={{ ...styles.card, background: "#c20a94" }}>
            <span style={styles.badge}>Design</span>
            <h3 style={styles.subtitle}>Figma</h3>
            <p style={styles.text}>8 hours ago</p>
        </div>

        </div>

    </div>
    </div>
);
}

const styles = {
body: {
    margin: 0,
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #dff6f0, #fcebd5)",
    fontFamily: "Segoe UI, sans-serif"
},
container: {
    width: "350px"
},
cardMain: {
    background: "linear-gradient(135deg, #b8f2e6, #dff6f0)",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    marginBottom: "20px"
},
grid: {
    display: "flex",
    gap: "15px"
},
card: {
    flex: 1,
    padding: "15px",
    borderRadius: "15px",
    boxShadow: "0 8px 15px rgba(0,0,0,0.1)"
},
badge: {
    fontSize: "12px",
    color: "#666"
},
title: {
    margin: "10px 0 5px",
    fontSize: "22px"
},
subtitle: {
    margin: "10px 0 5px",
    fontSize: "18px"
},
text: {
    fontSize: "12px",
    color: "#666"
}
};