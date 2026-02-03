import React from "react";
import styles from "./HowItWorks.module.css";
import {
  FaPhoneAlt,
  FaSearch,
  FaProjectDiagram,
  FaCogs,
  FaChartLine,
} from "react-icons/fa";

const steps = [
  {
    step: "01",
    icon: <FaPhoneAlt />,
    title: "Free Consultation",
    desc: "We start with a no-obligation consultation to understand your business goals.",
  },
  {
    step: "02",
    icon: <FaSearch />,
    title: "Requirement Analysis",
    desc: "Our experts analyze your challenges, market position, and growth opportunities.",
  },
  {
    step: "03",
    icon: <FaProjectDiagram />,
    title: "Strategy Planning",
    desc: "We craft a tailored consulting strategy aligned with your objectives.",
  },
  {
    step: "04",
    icon: <FaCogs />,
    title: "Execution & Guidance",
    desc: "Hands-on guidance during implementation to ensure smooth execution.",
  },
  {
    step: "05",
    icon: <FaChartLine />,
    title: "Results & Support",
    desc: "We measure outcomes, optimize performance, and provide ongoing support.",
  },
];

const HowItWorks = () => {
  return (
    <section className={styles.process}>
      <div className={styles.header}>
        <span className={styles.tag}>How It Works</span>
        <h2>A Simple, Transparent Consulting Process</h2>
        <p>
          Our proven step-by-step approach ensures clarity, confidence, and
          measurable results at every stage of your consulting journey.
        </p>
      </div>

      <div className={styles.timeline}>
        {steps.map((item, index) => (
          <div className={styles.step} key={index}>
            <div className={styles.marker}>
              <span className={styles.number}>{item.step}</span>
              <div className={styles.icon}>{item.icon}</div>
            </div>

            <div className={styles.content}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
