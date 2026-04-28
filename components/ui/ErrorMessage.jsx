function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div
      className="error-message"
      style={{
        color: "#ff6b6b",
        textAlign: "center",
        marginTop: "1rem",
        padding: "1rem",
        backgroundColor: "rgba(255, 107, 107, 0.1)",
        borderRadius: "8px",
      }}
    >
      {message}
    </div>
  );
}

export default ErrorMessage;
