import React from "react";
import styles from "./TrustStrip.module.css";
import { FaBriefcase, FaUsers, FaIndustry, FaCertificate } from "react-icons/fa";

const data = [
  {
    icon: <FaBriefcase />,
    value: "5+",
    label: "Years Experience",
  },
  {
    icon: <FaUsers />,
    value: "100+",
    label: "Happy Clients",
  },
  {
    icon: <FaIndustry />,
    value: "10+",
    label: "Industries Served",
  },
  {
    icon: <FaCertificate />,
    value: "Certified",
    label: "Experts & Partners",
  },
];

const TrustStrip = () => {
  return (
    <section className={styles.trust}>
      <div className={styles.wrapper}>
        {data.map((item, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{item.icon}</div>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <div className={styles.note}>
        Trusted by Startups, SMEs & Enterprises Worldwide
      </div>
    </section>
  );
};

export default TrustStrip;
