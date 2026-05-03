const CountRestaurant = ({ count }) => {
  return (
    <div style={{ padding: "8px 0", fontSize: "14px", color: "#555" }}>
      {count !== undefined ? `${count} restaurant${count !== 1 ? "s" : ""} found` : ""}
    </div>
  );
};

export default CountRestaurant;