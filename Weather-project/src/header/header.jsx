import React from "react";
import "./header.css";
const Header = () => {
  return(
    <>
    <header className="header">
      <div className="container">

    <h2 className="header-title">24/7 Forecast</h2>
    <ul className="header-list">
     <li className="header-item">Home</li>
     <li className="header-item">Who we are</li>
     <li className="header-item">Contacts</li>
     <li className="header-item">Menu</li>
     
    </ul>
    <button className="header-button">sign up</button>
    </div>
    </header>
    </>
  )
}
export default Header