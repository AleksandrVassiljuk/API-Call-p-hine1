function Loading() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Laadimine...</span>
      </div>
      <p style={{ marginTop: "10px" }}>Laadin filme...</p>
    </div>
  );
}

export default Loading;