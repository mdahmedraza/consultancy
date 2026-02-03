import React from "react";
import styles from "./VisionMission.module.css";
import { FaEye, FaRocket } from "react-icons/fa";

const VisionMission = () => {
  return (
    <section className={styles.vm}>
      <div className={styles.container}>
        {/* Vision */}
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaEye />
          </div>
          <h3>Our Vision</h3>
          <p>
            To become a trusted consulting partner for businesses worldwide by
            helping them grow with clarity, confidence, and sustainable
            strategies.
          </p>
        </div>

        {/* Mission */}
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaRocket />
          </div>
          <h3>Our Mission</h3>
          <p>
            Our mission is to empower businesses with practical consulting,
            actionable insights, and hands-on execution support that delivers
            real, measurable results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
