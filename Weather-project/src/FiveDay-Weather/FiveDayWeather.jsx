import React from "react";
import sun from '../img/sun-icon.png'
import cloud from '../img/cloud.png'
import rain from '../img/heavy-rain.png'
import './five-day-weather.css'

// Виносимо форматування в окрему функцію та додаємо захист
function formatDate(dateString) {
  if (!dateString || typeof dateString !== "string") return "";

  // Обов'язково замінюємо пробіл на 'T' для підтримки Safari та стабільності
  const isoFormattedString = dateString.replace(" ", "T");
  const date = new Date(isoFormattedString);

  // Перевірка, чи дата валідна
  if (isNaN(date.getTime())) {
    return "";
  }

  // Форматуємо у формат: sunday august 2
  const formattedDate = date
    .toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    .replace(",", ""); // Прибираємо кому між місяцем і днем

  return formattedDate.toLowerCase();
}

const strokeToIcon = (weather) => {
  switch (weather) {
    case "Clear":
      return <img className="icon" src={sun} alt="" />


    case "Rain":

      return <img className="icon" src={rain} alt="" />



    case "Clouds":

      return <img className="icon" src={cloud} alt="" />

  }
}
const strokeToText = (weather) => {
  switch(weather) {
    case "Clear": return <p className="weather-desc">clear sky</p>;
    case "Rain": return  <p className="weather-desc">light rain</p>;
    case "Clouds": return <p className="weather-desc">few clouds</p>;
  }
}

const FiveDayWeather = ({ forecast }) => {
  // Захист від відсутності даних під час асинхронного завантаження
  if (!forecast || !forecast.list) {
    return <div>Завантаження прогнозу...</div>;
  }

  // Фільтруємо елементи на 12:00:00
  const fiveDays = forecast.list.filter((item) =>
    item.dt_txt?.includes("12:00:00")
  );

  return (
    <section className="five-day">
      <div className="container">
        <h2 className="five-day-title">5-day forecast</h2>
        <ul className="five-day-list">
          {fiveDays.map((item) => (
            // В OpenWeather немає item.id, використовуємо унікальний timestamp item.dt
            <li key={item.dt} className="five-day-item">
              <h5 className="item-date">{formatDate(item.dt_txt)}</h5>   <div className="temp-wrap"> {strokeToIcon(item.weather[0].main)} <h5 className="max-temp">  {Math.round(item.main.temp_max)}</h5><h5 className="min-temp">/{Math.round(item.main.temp_min)}°C</h5></div> {strokeToText(item.weather[0].main)} 
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FiveDayWeather;