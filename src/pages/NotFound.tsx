import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./InfoPages.module.css";

const NotFound = () => {
  return (
    <div className={styles.center}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className={styles.kicker}>404</p>
        <h1>This trail is not on the map</h1>
        <p>The page you opened does not exist yet — or it moved camp.</p>
        <Link to="/">Back to home</Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
