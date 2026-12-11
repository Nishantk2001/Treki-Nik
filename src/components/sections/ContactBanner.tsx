import React from "react";
import { Link } from "react-router-dom";
import styles from "./ContactBanner.module.css";

const ContactBanner: React.FC = () => {
  return (
    <section className={styles.contactBanner}>
      <div className={styles.overlay}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h2 className={styles.heading}>
              Plan Your Next Himachal <br />
              Trek with Treki Nik
            </h2>
            <p className={styles.description}>
              Tell us your dates and group size — we’ll match a trail, season
              window, and packing list for your next mountain night.
            </p>
            <Link to="/contact" className={styles.contactButton}>
              LET’S TALK TRAVEL
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBanner;
