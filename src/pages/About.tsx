import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Calendar,
  Award,
  Heart,
  Compass,
  Leaf,
  Shield,
  Star,
  Mountain,
  ArrowRight,
} from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import styles from "./About.module.css";
import TeamMember1 from "../assets/images/brand/nishant-kumar.jpg";
import Karerilake from "../assets/images/treks/kareri-lake/1.jpeg";
import Triund from "../assets/images/treks/triund/1.jpeg";
import MountainImg from "../assets/images/common/mountain.jpg";
import { fadeUp, stagger } from "../motion/variants";

const stats = [
  { icon: Users, number: "2.5K+", label: "Trekkers guided" },
  { icon: MapPin, number: "14", label: "Himachal trails" },
  { icon: Calendar, number: "8+", label: "Years on trail" },
  { icon: Award, number: "4.9", label: "Group rating" },
];

const values = [
  {
    icon: Leaf,
    title: "Leave no trace",
    description:
      "Small groups, pack-out camps, and routes that respect Himachal’s fragile high meadows.",
  },
  {
    icon: Shield,
    title: "Safety first",
    description:
      "Local guides, weather calls, and the right to turn around when the pass is unsafe.",
  },
  {
    icon: Heart,
    title: "Personal care",
    description:
      "We match pace, load, and itinerary to your group — not a one-size brochure.",
  },
  {
    icon: Star,
    title: "Honest grading",
    description:
      "Easy means easy. Difficult means altitude and long days — no marketing fluff.",
  },
];

const milestones = [
  {
    year: "2016",
    title: "First ridge nights",
    text: "Treki Nik starts with weekend Triund and Kareri groups from Chandigarh.",
  },
  {
    year: "2019",
    title: "Pass season opens",
    text: "Hampta Pass and Bhrigu Lake join the calendar with small fixed departures.",
  },
  {
    year: "2022",
    title: "Kinnaur trails",
    text: "Quieter Kinnaur meadows like Yulla Kanda enter the roster.",
  },
  {
    year: "2025",
    title: "Still walking",
    text: "Same founder-led briefings, better packing lists, and Himachal-only focus.",
  },
];

const About = () => {
  return (
    <div className={styles.aboutPage}>
      <PageBanner
        kicker="Our story"
        title="Built on Himachal trails"
        lead="Treki Nik is a Chandigarh-born trekking crew led by Nishant Kumar — small groups, local camps, and routes we actually walk."
        image={Karerilake}
        tall
        actions={[
          { label: "Browse treks", to: "/treks" },
          { label: "Talk to us", to: "/contact", variant: "secondary" },
        ]}
      />

      <section className={styles.statsStrip}>
        <motion.div
          className={styles.statsGrid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className={styles.statCard}
              variants={fadeUp}
              whileHover={{ y: -6 }}
            >
              <stat.icon className={styles.statIcon} />
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <motion.div
              className={styles.storyContent}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <p className={styles.kicker}>Why we exist</p>
              <h2 className={styles.sectionTitle}>
                From a Chandigarh dream to Dhauladhar camps
              </h2>
              <p className={styles.storyText}>
                Treki Nik began because weekend mountains near home felt better
                when someone handled the logistics. Today we still run Himachal
                only — Kangra ridges, Kullu passes, Kinnaur meadows — with
                founder briefings and guides who know the trail, not a script.
              </p>
              <p className={styles.storyText}>
                We craft experiences that stay honest: clear grades, real
                packing lists, and camps that leave the meadow as we found it.
              </p>
              <Link to="/treks" className={styles.inlineLink}>
                See the trails we run
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              className={styles.storyVisual}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <img src={Triund} alt="Triund ridge" className={styles.storyMain} />
              <motion.img
                src={MountainImg}
                alt="Himachal peaks"
                className={styles.storyFloat}
                whileHover={{ y: -8, rotate: -2 }}
              />
              <div className={styles.storyBadge}>
                <Mountain size={18} />
                Himachal focus
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Milestones</p>
            <h2 className={styles.sectionTitle}>A short trail history</h2>
          </div>
          <div className={styles.timeline}>
            {milestones.map((item, index) => (
              <motion.article
                key={item.year}
                className={styles.timelineItem}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ x: 6 }}
              >
                <span className={styles.year}>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>How we walk</p>
            <h2 className={styles.sectionTitle}>Values on every departure</h2>
          </div>
          <motion.div
            className={styles.valuesGrid}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                className={styles.valueCard}
                variants={fadeUp}
                whileHover={{ y: -8 }}
              >
                <div className={styles.valueIcon}>
                  <value.icon size={22} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={styles.founderSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.founderCard}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={TeamMember1}
              alt="Nishant Kumar"
              className={styles.founderImage}
            />
            <div className={styles.founderCopy}>
              <p className={styles.kicker}>Founder</p>
              <h2>Nishant Kumar</h2>
              <p className={styles.founderRole}>
                <MapPin size={16} /> Chandigarh · Expedition planning
              </p>
              <p>
                Adventure seeker with years designing Himachal itineraries —
                from first Triund nights to Hampta Pass crossings. If you write
                us, there’s a good chance he reads it.
              </p>
              <div className={styles.founderActions}>
                <Link to="/contact" className={styles.primaryButton}>
                  Plan a trek with us
                </Link>
                <Link to="/blogs" className={styles.secondaryButton}>
                  Read trail notes
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.ctaBox}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div>
              <Compass size={28} />
              <h3>Ready for your next Himalayan night?</h3>
              <p>
                Pick a trail or tell us your dates — we’ll confirm the grade,
                season window, and packing list.
              </p>
            </div>
            <div className={styles.ctaButtons}>
              <Link to="/treks" className={styles.primaryButton}>
                Explore treks
              </Link>
              <Link to="/contact" className={styles.ghostButton}>
                Contact us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
