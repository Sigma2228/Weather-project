import React from "react";
import axios from 'axios'
const API = 'd35a11db8e4293e9d252fad41e180694'
const newsApi = '1ea8ce2d481747fb8d32294654c92447'

export const fetchCity = async (query, page) => {
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API}&units=metric&lang=uk`)
    return response.data
}
export const fetchForecast = async (query) => {
    const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${API}&units=metric`
    );

    return response.data;
}
export const fetchNews = async (query) => {
    try {
        const response = await axios.get(
            `https://newsapi.org/v2/everything?q=${query}&from=2026-07-07&sortBy=publishedAt&apiKey=${newsApi}`
        );

        console.log("News API:", response.data);

        return response.data;
    } catch (error) {
        console.error("News API error:", error);
    }
}