import React from "react";
import './footer.css'
import icon from '../img/link.png'
const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="container">
                    <div className="footer-desc">
                    <h2 className="footer-title">24/7 Forecast</h2>
                    <span className="footer-span">© 2023 24/7 Forecast. All rights reserved.
                        Precision weather tracking for professionals and
                        enthusiasts.</span>
                        </div>
                    <div className="address">
                        <h5 className="address-title">ADDRESS</h5>
                        <p className="address-desc">lisova 5</p>
                        <p className="address-desc">Kyiv, Ukraine</p>
                    </div>
                    <div className="contact-us">
                        <h5 className="contact-us-title">CONTACT US</h5>
                        <img src={icon} alt="" />
                    </div>
                    <ul className="footer-list">
                        <li className="footer-item">Who we are</li>
                        <li className="footer-item">Contacts</li>
                        <li className="footer-item">Menu</li>
                        <li className="footer-item">Privacy Police</li>
                    </ul>
                </div>
            </footer>
        </>
    )
}
export default Footer