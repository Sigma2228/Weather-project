import Header from './header/Header'
import React, { useContext } from 'react'
import Hero from './hero/Hero'
import RenderWeather from './API/RenderWeather'
import RenderNews from './API/RenderNews'
import RenderImages from './API/RenderImages'
import Footer from './Footer/Footer'
import { WeatherContext } from './Context/WeatherContext'

function App() {
  const { news, images } = useContext(WeatherContext)


  return (
    <>
      <Header />
      <Hero />
      <RenderWeather />
      {news.length > 0 && (
        <RenderNews news={news} />
      )}
      {images.length > 0 && (
        <RenderImages images={images} />
      )}
      <Footer />
    </>
  )
}

export default App