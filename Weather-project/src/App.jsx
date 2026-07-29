import Header from './header/Header'
import React from 'react'
import Hero from './hero/Hero'
import RenderWeather from './API/RenderWeather'
import HourlyChart from './Chart/Chart'
import SeeMore from './API/See-More'

function App() {

  return (
    <>
    <Header />
    <Hero />
    <RenderWeather/>
    </>
  )
}

export default App
