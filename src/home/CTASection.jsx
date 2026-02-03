import React from "react";
import styles from "./CTASection.module.css";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const CTASection = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <h2>Ready to Grow Your Business?</h2>
        <p>
          Let’s discuss your goals and build a clear, result-driven consulting
          strategy tailored to your business.
        </p>

        <div className={styles.actions}>
          <a href="#contact" className={styles.primary}>
            <FaPhoneAlt />
            Book a Free Call
          </a>

          <a href="#contact" className={styles.secondary}>
            <FaEnvelope />
            Contact Us
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className={styles.whatsapp}
          >
            <FaWhatsapp />
            WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
