import React from "react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "Their consulting helped us restructure our business strategy and increase revenue within 3 months.",
    name: "Rohit Sharma",
    company: "Founder, Growthify",
  },
  {
    quote:
      "Very professional approach. Clear strategy, real execution support, and measurable results.",
    name: "Ananya Verma",
    company: "Co-founder, StartUp Labs",
  },
  {
    quote:
      "They don’t just give advice, they work with you till results come.",
    name: "Amit Patel",
    company: "Director, Patel Enterprises",
  },
];

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className={styles.header}>
        <span className={styles.tag}>Testimonials</span>
        <h2>What Our Clients Say</h2>
        <p>
          Real feedback from businesses we’ve helped grow through smart,
          result-driven consulting.
        </p>
      </div>

      <div className={styles.grid}>
        {testimonials.map((item, index) => (
          <div className={styles.card} key={index}>
            <p className={styles.quote}>“{item.quote}”</p>
            <div className={styles.client}>
              <div className={styles.avatar}>
                {item.name.charAt(0)}
              </div>
              <div>
                <h4>{item.name}</h4>
                <span>{item.company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.comingSoon}>
        <span>More Client Success Stories Coming Soon 🚀</span>
      </div>
    </section>
  );
};

export default Testimonials;
