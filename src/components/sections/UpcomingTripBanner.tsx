import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, ArrowRight, Mountain } from "lucide-react";
import styles from "./UpcomingTripBanner.module.css";
import Kareri from "../../assets/images/treks/kareri-lake/1.jpeg";
import BgMountain from "../../assets/images/common/mountain.jpg";

interface TripDetails {
  id: string;
  destination: string;
  location: string;
  dates: string;
  duration: string;
  spotsLeft: number;
  daysUntil: number;
  imageUrl: string;
  imageAlt: string;
  slug: string;
}

interface UpcomingTripBannerProps {
  className?: string;
  tripDetails?: TripDetails;
}

const defaultTripDetails: TripDetails = {
  id: "kareri-lake",
  destination: "Kareri Lake",
  location: "Kangra, Himachal Pradesh",
  dates: "May 16–18, 2027",
  duration: "3 days",
  spotsLeft: 6,
  daysUntil: 28,
  imageUrl: Kareri,
  imageAlt: "Kareri Lake trek",
  slug: "kareri-lake",
};

const UpcomingTripBanner: React.FC<UpcomingTripBannerProps> = ({
  className,
  tripDetails = defaultTripDetails,
}) => {
  return (
    <section className={`${styles.banner} ${className || ""}`}>
      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${BgMountain})` }}
      />
      <div className={styles.overlay} />

      <div className={styles.container}>
        <motion.div
          className={styles.imageCard}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
        >
          <img
            src={tripDetails.imageUrl}
            alt={tripDetails.imageAlt}
            className={styles.tripImage}
          />
          <div className={styles.imageShade} />
          <span className={styles.imageTag}>
            <Mountain size={14} />
            Featured departure
          </span>
        </motion.div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <span className={styles.badge}>Next adventure</span>
          <h3 className={styles.destination}>{tripDetails.destination}</h3>
          <p className={styles.location}>{tripDetails.location}</p>

          <div className={styles.details}>
            <span className={styles.detail}>
              <Calendar size={15} />
              {tripDetails.dates}
            </span>
            <span className={styles.detail}>
              <Users size={15} />
              {tripDetails.spotsLeft} spots left
            </span>
            <span className={styles.detail}>
              <Clock size={15} />
              {tripDetails.duration}
            </span>
          </div>

          <div className={styles.actions}>
            <Link
              to={`/treks/${tripDetails.slug}`}
              className={styles.joinButton}
            >
              Join this trek
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className={styles.secondaryButton}>
              Ask about dates
            </Link>
          </div>
        </motion.div>

        <motion.div
          className={styles.countdown}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
        >
          <span className={styles.countdownNumber}>
            {tripDetails.daysUntil}
          </span>
          <span className={styles.countdownLabel}>Days to go</span>
          <span className={styles.countdownHint}>Limited seats</span>
        </motion.div>
      </div>
    </section>
  );
};

export default UpcomingTripBanner;
