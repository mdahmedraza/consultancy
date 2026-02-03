import React from "react";
import styles from "./Values.module.css";
import { FaHandshake, FaLightbulb, FaShieldAlt, FaRocket } from "react-icons/fa";

const valuesData = [
  {
    icon: <FaHandshake />,
    title: "Integrity & Transparency",
    desc: "We believe in honest guidance, clear communication, and long-term relationships built on trust.",
  },
  {
    icon: <FaLightbulb />,
    title: "Strategic Thinking",
    desc: "Every decision we recommend is driven by data, experience, and a deep understanding of your business.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Client-First Approach",
    desc: "Your goals become our goals. We focus on solutions that create real and measurable impact.",
  },
  {
    icon: <FaRocket />,
    title: "Growth Mindset",
    desc: "We constantly evolve, adapt, and innovate to help businesses scale in a changing market.",
  },
];

const Values = () => {
  return (
    <section className={styles.values}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tag}>Our Core Values</span>
          <h2>Principles That Guide Everything We Do</h2>
          <p>
            Our values shape how we think, how we work, and how we help our
            clients succeed.
          </p>
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {valuesData.map((item, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.icon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
