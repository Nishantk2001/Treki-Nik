import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { getRelatedTreks, getTrekBySlug } from "../data/treks";
import styles from "./TrekDetail.module.css";

const TrekDetail = () => {
  const { slug } = useParams();
  const trek = slug ? getTrekBySlug(slug) : undefined;
  const related = slug ? getRelatedTreks(slug) : [];
  const [openDay, setOpenDay] = useState(1);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);

  if (!trek) {
    return (
      <div className={styles.missing}>
        <div>
          <h1>Trek not found</h1>
          <Link to="/treks">Browse Himachal treks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <motion.img
          style={{ y }}
          src={trek.image}
          alt={trek.name}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Link to="/treks" className={styles.back}>
            ← All Himachal treks
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {trek.name}
          </motion.h1>
          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {trek.tagline}
          </motion.p>
        </div>
      </section>

      <div className={styles.stats}>
        {[
          ["Region", trek.region],
          ["Duration", trek.duration],
          ["Grade", trek.difficulty],
          ["Max altitude", trek.altitude],
          ["From", `₹${trek.price.toLocaleString("en-IN")}`],
        ].map(([label, value]) => (
          <motion.div
            key={label}
            className={styles.stat}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>{label}</span>
            <strong>{value}</strong>
          </motion.div>
        ))}
      </div>

      <div className={styles.layout}>
        <div>
          <div className={styles.gallery}>
            <motion.img
              src={trek.gallery[0]}
              alt=""
              className={styles.mainShot}
              whileHover={{ scale: 1.02 }}
            />
            <motion.img
              src={trek.gallery[1]}
              alt=""
              className={styles.sideShot}
              whileHover={{ scale: 1.04 }}
            />
            <motion.img
              src={trek.gallery[2]}
              alt=""
              className={styles.sideShot}
              whileHover={{ scale: 1.04 }}
            />
          </div>

          <div className={styles.body}>
            <h2>The trail</h2>
            <p>{trek.description}</p>
            <div className={styles.highlights}>
              {trek.highlights.map((item) => (
                <motion.div
                  key={item}
                  className={styles.highlight}
                  whileHover={{ x: 6 }}
                >
                  {item}
                </motion.div>
              ))}
            </div>

            <h2>Itinerary</h2>
            {trek.itinerary.map((day) => (
              <button
                key={day.day}
                className={styles.day}
                onClick={() =>
                  setOpenDay((current) => (current === day.day ? 0 : day.day))
                }
              >
                <div className={styles.dayHead}>
                  <span>
                    Day {day.day} — {day.title}
                  </span>
                  <motion.span
                    animate={{ rotate: openDay === day.day ? 180 : 0 }}
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </div>
                <AnimatePresence>
                  {openDay === day.day ? (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {day.detail}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>

        <motion.aside
          className={styles.book}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3>Walk this with us</h3>
          <p>
            Best season: {trek.bestSeason}. Distance about {trek.distance}. Rating{" "}
            {trek.rating}/5 from our groups.
          </p>
          <Link to="/contact">Enquire / book dates</Link>
        </motion.aside>
      </div>

      <section className={styles.related}>
        <h2>Other Himachal trails</h2>
        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <motion.div key={item.slug} whileHover={{ y: -8 }}>
              <Link to={`/treks/${item.slug}`}>
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TrekDetail;
