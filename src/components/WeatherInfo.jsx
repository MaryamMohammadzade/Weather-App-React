export default function WeatherInfo({data}) {
if (!data) return null;
    return(
         <div className={`weather ${data ? "show" : ""}`}>
            <img src={data.icon} className="weather-icon" alt="" />
            <h1 className="temp">{data.temp}</h1>
            <h2 className="city">{data.city}</h2>
        </div>  
    );
}