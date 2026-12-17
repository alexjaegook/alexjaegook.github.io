import React from "react";
import styles from "./Hero.module.css";

// import of images
import ProfilePicture from "/assets/hero/profile_picture.webp"

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Alex Jaegook Kim</h1>
        <p className={styles.description}>
            I'm a ML Software Engineer at Apple 🍎. Passionate about learning and helping others! Feel free to reach out!
        </p>
        <div className={styles.buttons}>
          <a href="mailto:alexjaegook@gmail.com" className={styles.contactBtn}>
            Contact Me
          </a>
          <a href="/resume.pdf" data-goatcounter-click="resume-hero" className={styles.resumeBtn} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
      <img
        src={ProfilePicture}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
