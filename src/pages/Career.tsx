import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import InfoLayout from "./InfoLayout";
import styles from "./InfoPages.module.css";
import hero from "../assets/images/common/img1.jpg";

const roles = [
  {
    title: "Trek leader — Himachal",
    place: "Seasonal · Dharamshala / Manali",
  },
  {
    title: "Camp cook",
    place: "Seasonal · On trail",
  },
  {
    title: "Guest experience (Chandigarh)",
    place: "Part-time · Bookings & briefings",
  },
];

const Career = () => {
  return (
    <InfoLayout
      kicker="Join the crew"
      title="Careers at Treki Nik"
      lead="We hire people who like early starts, honest briefings, and getting a group down the mountain well."
      image={hero}
    >
      <div className={styles.jobs}>
        {roles.map((role) => (
          <motion.div
            key={role.title}
            className={styles.job}
            whileHover={{ x: 6 }}
          >
            <div>
              <h2>{role.title}</h2>
              <p>{role.place}</p>
            </div>
            <Link to="/contact">Apply</Link>
          </motion.div>
        ))}
      </div>
    </InfoLayout>
  );
};

export default Career;
