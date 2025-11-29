export default function Details({ humidity, wind }) {
  return (
    <div className={`details ${humidity ? "show" : ""}`}>
      <div className="col">
        <img src="../public/images/humidity.png" alt="humidity" />
        <div>
          <p className="humidity">{humidity}</p>
          <p>Humidity</p>
        </div>
      </div>

      <div className="col">
        <img src="../public/images/wind.png" alt="wind" />
        <div>
          <p className="wind">{wind}</p>
          <p>Wind Speed</p>
        </div>
      </div>
    </div>
  );
}
