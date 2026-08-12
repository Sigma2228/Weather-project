import React from "react";
import axios from "axios";

const API = "d35a11db8e4293e9d252fad41e180694";
const newsApi = "1ea8ce2d481747fb8d32294654c92447";
const imageApi = "1M1nA4MNwi3LGphJQTe1i1zdiJDQL5haGsSnoeKqoxwh0UM8fVWcOMPA"

const fallbackNews = (query) => [
  {
    title: `Latest updates for ${query}`,
    description:
      "Live news is temporarily unavailable, so a local preview is shown instead.",
    url: "#",
    urlToImage:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80",
  },
];

export const fetchImages = async(query) => {
  const response = await axios.get(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=4`,
  {
    headers: {
      Authorization: imageApi
    }
  }
)
  return response.data
}

export const fetchCity = async (query, page) => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API}&units=metric&lang=uk`
  );
  return response.data;
};

export const fetchForecast = async (query) => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${API}&units=metric`
  );

  return response.data;
};

export const fetchNews = async (query, page = 1) => {
  try {
    const fromDate = new Date(
      Date.now() - 7 * 24 * 60 * 60 * 1000
    )
      .toISOString()
      .slice(0, 10);

    

    const response = await axios.get(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        query
      )}&from=${fromDate}&sortBy=publishedAt&apiKey=${newsApi}`
    );

    const articles = response?.data?.articles ?? [];

    const shortArticles = articles.slice(0, 4).map(article => ({
      title: article.title,
      description: article.description?.slice(0, 70) + "...",
      url: article.url,
      urlToImage: article.urlToImage,
    }));

    return shortArticles.length > 0
      ? shortArticles
      : fallbackNews(query);
  } catch (error) {
    console.error("News API error:", error);

    return fallbackNews(query);
  }
};