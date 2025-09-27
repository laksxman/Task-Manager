import Link from "next/link";

export default function Home() {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
  };

  const titleStyle = {
    fontSize: "24px",
    fontWeight: 600,
    margin: 0,
  };

  const textStyle = {
    marginTop: "8px",
    color: "#475569", 
    fontSize: "16px",
  };

  const linkWrapperStyle = {
    marginTop: "16px",
  };

  const linkStyle = {
    display: "inline-block",
    backgroundColor: "#4f46e5", 
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Welcome</h2>
        <p style={textStyle}>Open the task board and manage tasks.</p>
        <div style={linkWrapperStyle}>
          <Link href="/tasks" style={linkStyle}>
            Go to Tasks
          </Link>
        </div>
      </div>
    </div>
  );
}
