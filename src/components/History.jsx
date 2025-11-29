export default function History({ list = [], onSelect }) {
  if (!list || list.length === 0) return null;

  return (
    <div className={`history ${list ? "show" : "" }`}>
      <p>Recent searches:</p>
      <ul className="history-list">
        {list.map((city, idx) => (
          <li key={idx} onClick={() => onSelect(city)}>
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
}
