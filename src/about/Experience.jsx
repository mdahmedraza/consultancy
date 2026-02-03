import React from "react";
import styles from "./Experience.module.css";
import { FaBriefcase, FaChartLine, FaUsers } from "react-icons/fa";

const stats = [
  {
    icon: <FaBriefcase />,
    value: "5+ Years",
    label: "Consulting Experience",
  },
  {
    icon: <FaUsers />,
    value: "100+",
    label: "Businesses Helped",
  },
  {
    icon: <FaChartLine />,
    value: "Multiple Industries",
    label: "Proven Growth Results",
  },
];

const Experience = () => {
  return (
    <section className={styles.experience}>
      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.content}>
          <span className={styles.tag}>Experience & Background</span>
          <h2>
            Experience That <br /> Drives Real Growth
          </h2>

          <p>
            Our consulting journey is built on hands-on experience with
            businesses at different growth stages — from early startups to
            established enterprises.
          </p>

          <p>
            We’ve worked closely with founders and leadership teams to solve
            real-world challenges related to strategy, operations, scaling, and
            decision-making.
          </p>

          <p>
            This experience allows us to deliver solutions that are not just
            theoretical, but practical, executable, and result-oriented.
          </p>
        </div>

        {/* Right Stats */}
        <div className={styles.stats}>
          {stats.map((item, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.icon}>{item.icon}</div>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
