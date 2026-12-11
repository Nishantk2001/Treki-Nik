import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  treks,
  trekDifficulties,
  trekRegions,
  type TrekDifficulty,
} from "../data/treks";
import { fadeUp, stagger } from "../motion/variants";
import PageBanner from "../components/common/PageBanner";
import styles from "./Treks.module.css";
import heroImg from "../assets/images/treks/kareri-lake/1.jpeg";

const Treks = () => {
  const [region, setRegion] = useState("All");
  const [difficulty, setDifficulty] = useState<"All" | TrekDifficulty>("All");

  const filtered = useMemo(() => {
    return treks.filter((trek) => {
      const regionOk = region === "All" || trek.region === region;
      const diffOk = difficulty === "All" || trek.difficulty === difficulty;
      return regionOk && diffOk;
    });
  }, [region, difficulty]);

  return (
    <div className={styles.page}>
      <PageBanner
        kicker="Himachal Pradesh only"
        title="All Himachal treks"
        lead="Kangra ridges, Kullu passes, Kinnaur meadows — small groups, local camps, and trails we actually walk."
        image={heroImg}
        tall
        actions={[
          { label: "Ask about dates", to: "/contact" },
          { label: "Read blogs", to: "/blogs", variant: "secondary" },
        ]}
      />

      <div className={styles.filters}>
        <div className={styles.row}>
          <span className={styles.label}>Region</span>
          {trekRegions.map((item) => (
            <motion.button
              key={item}
              className={region === item ? styles.chipActive : styles.chip}
              onClick={() => setRegion(item)}
              whileTap={{ scale: 0.96 }}
            >
              {item}
            </motion.button>
          ))}
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Grade</span>
          {trekDifficulties.map((item) => (
            <motion.button
              key={item}
              className={difficulty === item ? styles.chipActive : styles.chip}
              onClick={() => setDifficulty(item)}
              whileTap={{ scale: 0.96 }}
            >
              {item}
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div
        className={styles.grid}
        variants={stagger}
        initial="hidden"
        animate="show"
        key={`${region}-${difficulty}`}
      >
        {filtered.map((trek) => (
          <motion.div
            key={trek.slug}
            variants={fadeUp}
            layout
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <Link to={`/treks/${trek.slug}`} className={styles.card}>
              <motion.img
                src={trek.image}
                alt={trek.name}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              <div className={styles.cardShade} />
              <div className={styles.cardBody}>
                <div className={styles.badges}>
                  <span className={styles.badge}>{trek.region}</span>
                  <span className={styles.badge}>{trek.difficulty}</span>
                  <span className={styles.badge}>{trek.duration}</span>
                </div>
                <h2>{trek.name}</h2>
                <p>{trek.tagline}</p>
                <div className={styles.cardMeta}>
                  <span>{trek.altitude}</span>
                  <span>From ₹{trek.price.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Treks;
