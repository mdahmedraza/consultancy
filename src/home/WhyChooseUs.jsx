import React from "react";
import styles from "./WhyChooseUs.module.css";
import {
  FaUserTie,
  FaTools,
  FaLayerGroup,
  FaBullseye,
  FaHeadset,
} from "react-icons/fa";

const points = [
  {
    icon: <FaUserTie />,
    title: "Experienced Consultants",
    desc: "Work with industry professionals who bring years of real-world consulting experience.",
  },
  {
    icon: <FaTools />,
    title: "Practical Solutions",
    desc: "We focus on actionable strategies that deliver measurable business impact.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Industry-Specific Strategy",
    desc: "Tailored consulting frameworks designed specifically for your industry.",
  },
  {
    icon: <FaBullseye />,
    title: "Result-Driven Approach",
    desc: "Every recommendation is aligned with clear goals and tangible outcomes.",
  },
  {
    icon: <FaHeadset />,
    title: "Ongoing Support",
    desc: "Continuous guidance and support even after implementation.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className={styles.why}>
      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.left}>
          <span className={styles.tag}>Why Choose Us</span>
          <h2>
            A Consulting Partner <br />
            You Can Trust
          </h2>
          <p>
            We don’t offer generic advice. Our consulting approach is built on
            experience, execution, and results — helping businesses make smarter
            decisions with confidence.
          </p>
        </div>

        {/* Right Content */}
        <div className={styles.right}>
          {points.map((item, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.icon}>{item.icon}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
