import React, { useContext } from "react";
import './see-more.css'
import { WeatherContext } from "../Context/WeatherContext";
import HourlyChart from "../Chart/Chart";
import wind from '../img/wind.png';
import feels from '../img/feelslike.png'
import pressure from '../img/pressure.png'
import temperature from '../img/temperaturerange.png'
import humidity from '../img/humidity.png'
import visibility from '../img/visibility.png'
import FiveDayWeather from "../FiveDay-Weather/FiveDayWeather";

const SeeMore = ({ city }) => {
    console.log(city)
    return (
        <>
         <div className="container">
      <div className="see-more-wrap">

        <div className="see-more-card">
          <h5 className="see-more-title">Wind speed</h5>
          <p className="see-more-value">{city.wind.speed} m/s</p>
          <img className="icon" src={wind} alt="" />
        </div>

        <div className="see-more-card">
          <h5 className="see-more-title">Feels like</h5>
          <p className="see-more-value">{city.main.feels_like}°C</p>
          <img className="icon" src={feels} alt="" />
        </div>

        <div className="see-more-card">
          <h5 className="see-more-title">Pressure</h5>
          <p className="see-more-value">{city.main.pressure} hPa</p>
          <img className="icon" src={pressure} alt="" />
        </div>

        <div className="see-more-card">
          <h5 className="see-more-title">Temperature</h5>
          <p className="see-more-value">
            Min: {city.main.temp_min}°C
          </p>
          <p className="see-more-value">
            Max: {city.main.temp_max}°C
          </p>
          <img className="icon" src={temperature} alt="" />
        </div>

        <div className="see-more-card">
          <h5 className="see-more-title">Humidity</h5>
          <p className="see-more-value">{city.main.humidity}%</p>
          <img className="icon" src={humidity} alt="" />
        </div>

        <div className="see-more-card">
          <h5 className="see-more-title">Visibility</h5>
          <p className="see-more-value">{city.visibility} m</p>
          <img className="icon" src={visibility} alt="" />
        </div>

      </div>
    </div>
    <HourlyChart forecast={city.forecast} />
    <FiveDayWeather forecast={city.forecast} />
        </>
    )
}
export default SeeMore;