import React, { useContext, useState } from "react";
import { WeatherContext } from "../Context/WeatherContext";
const RenderNews = () => {
    const { news } = useContext(WeatherContext)
    console.log(news);
    
    return (
        <>
        <ul>
            {news.map(wrinkle => (
                <li key={wrinkle.url}><img src={wrinkle.urlToImage} /> <p>{wrinkle.description}</p></li>
            ))}
        </ul>
        </>
    )
}
export default RenderNews;