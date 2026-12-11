import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mountain, Clock, Activity } from "lucide-react";
import styles from "./Destinations.module.css";
import { treks } from "../../data/treks";

const destinations = treks.slice(0, 5).map((trek) => ({
  id: trek.slug,
  name: trek.name,
  slug: trek.slug,
  duration: trek.duration,
  difficulty: trek.difficulty,
  altitude: trek.altitude,
  tagline: trek.tagline,
  image: trek.image,
}));

const Destinations: React.FC = () => {
  const [activeId, setActiveId] = useState(destinations[0]?.id ?? "");

  return (
    <section className={styles.destinationsSection}>
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <p className={styles.kicker}>Himachal trails</p>
          <h2 className={styles.sectionTitle}>Choose your next trek</h2>
        </div>

        <div
          className={styles.destinationCards}
          onMouseLeave={() => setActiveId(destinations[0]?.id ?? "")}
        >
          {destinations.map((destination) => {
            const isActive = activeId === destination.id;

            return (
              <div
                key={destination.id}
                className={`${styles.destinationCard} ${
                  isActive ? styles.active : ""
                }`}
                onMouseEnter={() => setActiveId(destination.id)}
              >
                <Link
                  to={`/treks/${destination.slug}`}
                  className={styles.cardLink}
                >
                  <div
                    className={styles.cardImage}
                    style={{ backgroundImage: `url(${destination.image})` }}
                  />
                  <div className={styles.cardShade} />

                  <div className={styles.collapsedLabel}>
                    <span className={styles.visitLabel}>Visit</span>
                    <h3 className={styles.destinationName}>
                      {destination.name}
                    </h3>
                  </div>

                  <div className={styles.expandedContent}>
                    <h3 className={styles.expandedTitle}>{destination.name}</h3>
                    <p className={styles.tagline}>{destination.tagline}</p>
                    <div className={styles.metaRow}>
                      <span>
                        <Clock size={14} />
                        {destination.duration}
                      </span>
                      <span>
                        <Activity size={14} />
                        {destination.difficulty}
                      </span>
                      <span>
                        <Mountain size={14} />
                        {destination.altitude}
                      </span>
                    </div>
                    <span className={styles.exploreCta}>
                      Explore trek
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        <div className={styles.viewMoreContainer}>
          <Link to="/treks" className={styles.viewMoreButton}>
            View all treks
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
