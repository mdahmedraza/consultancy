import React from "react";
import styles from "./Contact.module.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section className={styles.contact}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tag}>Get in Touch</span>
          <h2>Ready to Grow Your Business? Reach Out Today!</h2>
          <p>Fill out the form or use any of the methods below — we’ll respond promptly.</p>
        </div>

        <div className={styles.main}>
          {/* Form */}
          <form className={styles.form}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="6" required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {/* Contact Info */}
          <div className={styles.info}>
            <div className={styles.card}>
              <FaEnvelope className={styles.icon} />
              <h4>Email</h4>
              <p>contact@consultify.com</p>
            </div>

            <div className={styles.card}>
              <FaPhone className={styles.icon} />
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>

            <div className={styles.card}>
              <FaWhatsapp className={styles.icon} />
              <h4>WhatsApp</h4>
              <p>+91 98765 43210</p>
            </div>

            <div className={styles.card}>
              <FaMapMarkerAlt className={styles.icon} />
              <h4>Office</h4>
              <p>123 Business Street, City, Country</p>
            </div>

            {/* Optional Google Map */}
            <div className={styles.map}>
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086259171109!2d144.95592631531656!3d-37.81720974223647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43c1f9b4d7%3A0x5045675218ce7e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1618359342712!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
