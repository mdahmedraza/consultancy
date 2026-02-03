import React from "react";
import styles from "./FounderStory.module.css";

const FounderStory = () => {
  return (
    <section className={styles.story}>
      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.content}>
          <span className={styles.tag}>Our Story</span>
          <h2>
            Built on Experience. <br /> Driven by Results.
          </h2>

          <p>
            Consultify was founded with a simple belief — businesses don’t fail
            because of lack of effort, they fail due to lack of clarity and
            direction.
          </p>

          <p>
            After working closely with startups, SMEs, and growing enterprises,
            we saw a common problem: great ideas without structured execution.
            That’s where our consulting journey began.
          </p>

          <p>
            Today, we help businesses make confident decisions, build scalable
            strategies, and achieve sustainable growth with hands-on guidance —
            not just advice.
          </p>
        </div>

        {/* Right Visual */}
        <div className={styles.visual}>
          <div className={styles.card}>
            <h3>Founder’s Note</h3>
            <p>
              “Consulting is not about giving opinions — it’s about taking
              responsibility for outcomes.”
            </p>
            <span>— Founder & Principal Consultant</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
