import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
    } else {
      navigate("/");
    }
  };

  return (
    <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px" }}>
      <input
        type="text"
        placeholder="Search restaurants..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ padding: "8px 12px", borderRadius: "4px", border: "1px solid #ccc", width: "250px" }}
      />
      <button type="submit" style={{ padding: "8px 16px", borderRadius: "4px", background: "#e74c3c", color: "#fff", border: "none", cursor: "pointer" }}>
        Search
      </button>
    </form>
  );
};

export default Search;
