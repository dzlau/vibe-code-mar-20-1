export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
        Welcome to Next.js
      </h1>
      <p style={{ fontSize: "1.25rem", color: "#666" }}>
        Get started by editing <code>src/app/page.tsx</code>
      </p>
    </main>
  );
}
