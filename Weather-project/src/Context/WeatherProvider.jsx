import React, { useState, useEffect } from "react"
import { WeatherContext } from "./WeatherContext"
import { fetchCity, fetchForecast, fetchNews, fetchImages } from "../API/API"
function getCityTimeUniversal(timezoneInput) {
    const now = new Date();

    // ВАРІАНТ 1: Прийшла назва таймзони (рядок, наприклад: "Europe/Paris")
    if (typeof timezoneInput === 'string') {
        return now.toLocaleTimeString('uk-UA', {
            timeZone: timezoneInput,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    // ВАРІАНТ 2: Прийшло зміщення в секундах (число, наприклад: 7200)
    if (typeof timezoneInput === 'number') {
        // Обчислюємо UTC timestamp в мілісекундах
        const utcTimestamp = now.getTime() + (now.getTimezoneOffset() * 60 * 1000);
        // Додаємо зміщення міста (секунди * 1000)
        const cityDate = new Date(utcTimestamp + (timezoneInput * 1000));

        // Форматуємо отриману дату у вигляд ГГ:ХХ:СС
        return cityDate.toLocaleTimeString('uk-UA', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    return "Некоректні дані";
}

const WeatherProvider = ({ children }) => {
    const [images, setImages] = useState([])
    const [news, setNews] = useState([])
    const [cities, setCities] = useState(() => {
        const savedCities = localStorage.getItem("cities");

        return savedCities ? JSON.parse(savedCities) : [];
    });
    const getCity = async (query) => {
        try {
            const city = await fetchCity(query);
            
            const forecast = await fetchForecast(query);
            const newsArticles = await fetchNews(query)
            const imagesData = await fetchImages(query);
            const date = getCityTimeUniversal(city.timezone)
            const newCity = {
                ...city, date, forecast, images: imagesData.photos, news: newsArticles
            }
            

            setNews(newsArticles)
            setImages(imagesData.photos);
            setCities(prev => [...prev, newCity]);

        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        localStorage.setItem("cities", JSON.stringify(cities));
    }, [cities]);

    const getNews = async (query, page = 1) => {
        try {
            const newsArticles = await fetchNews(query, page);

            setNews(prev => [...prev, ...newsArticles]);

        } catch (error) {
            console.error(error);
        }
    };

    const updateCard = async (id, query) => {
        try {
            const city = await fetchCity(query);
            const forecast = await fetchForecast(query);
            const newsArticles = await fetchNews(query)
            const imagesData = await fetchImages(query);
            const date = getCityTimeUniversal(city.timezone)
            const newCity = {
                ...city, date, forecast, images: imagesData.photos, news: newsArticles
            }
            setImages(imagesData.photos);
            setNews(newsArticles);
            setCities(prev => prev.map(city => city.id !== id ? city : newCity))

        } catch (error) {
            console.error(error);
        }

    }

    const removeCity = (id) => {
        setCities(prev => prev.filter(city => city.id !== id));
    };
    return (
        <>
            <WeatherContext.Provider
                value={{ cities, news, getCity, removeCity, updateCard, getNews, images, }}
            >
                {children}
            </WeatherContext.Provider>
        </>
    )
}
export default WeatherProvider