import Header from './header/Header'
import React from 'react'
import Hero from './hero/Hero'
import RenderWeather from './API/RenderWeather'
import HourlyChart from './Chart/Chart'
import SeeMore from './API/See-More'
import RenderNews from './API/RenderNews'

function App() {

  return (
    <>
    <Header />
    <Hero />
    <RenderWeather/>
    <RenderNews />
    </>
  )
}

export default App
