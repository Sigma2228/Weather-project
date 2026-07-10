import React from "react";
import "./header.css";
const Header = () => {
  return(
    <>
    <header>
    <h2>24/7 Forecast</h2>
    <ul className="header-list">
     <li className="header-item">Home</li>
     <li className="header-item">Who we are</li>
     <li className="header-item">Contacts</li>
     <li className="header-item">Menu</li>
     <button className="header-button">sign up</button>
    </ul>
    </header>
    </>
  )
}
export default Header