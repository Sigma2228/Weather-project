import React, { useContext } from "react";
import { WeatherContext } from "../Context/WeatherContext";
import './renderimage.css'
const RenderImages = () => {
    console.log("RenderImages працює");
    const {images = []} = useContext(WeatherContext)
    return (
        <>
        <section className="render-images">
            <div className="container">
                <h2 className="render-title">Beautiful pictures</h2>
                <ul className="render-list">
                    {images.map(image => (
                        <li className="render-li" key={image.id}><img className="render-image" src={image.src.medium} alt="" /></li>
                    ))}
                </ul>
            </div>
        </section>
        </>
    )
}
export default RenderImages;