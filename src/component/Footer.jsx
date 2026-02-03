import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* About */}
        <div className={styles.col}>
          <h3 className={styles.logo}>Consultify</h3>
          <p className={styles.about}>
            We help businesses grow with smart, practical, and result-driven
            consulting strategies tailored to their goals.
          </p>
          <div className={styles.socials}>
            {/* <a href="#"><FaFacebookF /></a> */}
            {/* <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a> */}
            <p><FaFacebookF /></p>
            <p><FaLinkedinIn /></p>
            <p><FaInstagram /></p>
            <p><FaTwitter /></p>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.coll}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to='/about'>about</Link></li>
            <li><Link to='/services'>Services</Link></li>
            <li><Link to='/whyus'>Why Choose Us</Link></li>
            <li><Link to='/process'>Process</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h4>Contact</h4>
          <ul className={styles.contact}>
            <li>
              <FaEnvelope />
              <span>hello@consultify.com</span>
            </li>
            <li>
              <FaPhoneAlt />
              <span>+91 99999 99999</span>
            </li>
            <li>
              <FaMapMarkerAlt />
              <span>India · Global Consulting</span>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className={styles.col}>
          <h4>Legal</h4>
          <ul>
            {/* <li><a href="#">Privacy Policy</a></li> */}
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        © {new Date().getFullYear()} Consultify. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
