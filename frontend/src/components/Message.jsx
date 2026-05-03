const Message = ({ type = "info", children }) => {
  const styles = {
    error:   { background: "#fdecea", color: "#c0392b", border: "1px solid #e74c3c" },
    success: { background: "#eafaf1", color: "#1e8449", border: "1px solid #2ecc71" },
    warning: { background: "#fef9e7", color: "#b7950b", border: "1px solid #f1c40f" },
    info:    { background: "#eaf4fb", color: "#1a5276", border: "1px solid #3498db" },
  };

  return (
    <div style={{
      ...styles[type] || styles.info,
      padding: "12px 16px",
      borderRadius: "6px",
      margin: "10px 0",
      fontSize: "14px",
    }}>
      {children}
    </div>
  );
};

export default Message;