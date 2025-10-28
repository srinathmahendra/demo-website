import React from "react";
import "./FooterSection.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaGlobeAsia,
  FaBusAlt,
} from "react-icons/fa";

const FooterSection = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Contact Us */}
        <div className="footer-column">
          <h3>Contact us</h3>
          <p>Address: amet, consetetur sadipscing elitr, sed diam</p>
          <p>Email id: eirmod tempor invidunt ut labore et dolore</p>
          <p>Phone no: 123456789</p>
        </div>

        {/* Follow Us */}
        <div className="footer-column">
          <h3>Follow us</h3>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaGlobeAsia /></a>
          </div>
        </div>

        {/* Head Office */}
        <div className="footer-column">
          <h3>Head Office</h3>
          <ul>
            <li><FaMapMarkerAlt /> Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut</li>
            <li><FaClock /> Lorem ipsum dolor sit amet, consetetur sadipscing elitr</li>
            <li><FaEnvelope /> Lorem ipsum dolor sit amet, consetetur sadipscing elitr</li>
            <li><FaBusAlt /> Lorem ipsum asd asdsaweeq Lorem Ipsum</li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} All Rights Reserved. Privacy Policy</p>
      </div>
    </footer>
  );
};

export default FooterSection;
