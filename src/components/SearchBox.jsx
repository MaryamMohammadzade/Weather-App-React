import { useState } from "react";

export default function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = () => {
    if (!city.trim()) return;
    onSearch(city);
  };

  return (
    <div className="search">
      <input 
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSubmit}>
        <img src="../../public/images/search.png" alt="search" />
      </button>
    </div>
  );
}
