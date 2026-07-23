import React, { useContext } from "react";
import { WeatherContext } from "../Context/WeatherContext";

const SeeMore = ({ city }) => {
    return(
        <>
        <h5>wing speed {city.main.wind_speed}</h5>
        </>
    )
}
export default SeeMore;