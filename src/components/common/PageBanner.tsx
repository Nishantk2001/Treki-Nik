import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./PageBanner.module.css";

interface BannerAction {
  label: string;
  to: string;
  variant?: "primary" | "secondary";
}

interface PageBannerProps {
  kicker: string;
  title: string;
  lead: string;
  image: string;
  tall?: boolean;
  actions?: BannerAction[];
  children?: ReactNode;
}

const PageBanner = ({
  kicker,
  title,
  lead,
  image,
  tall = false,
  actions,
  children,
}: PageBannerProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 420], [0, 90]);

  return (
    <section className={`${styles.banner} ${tall ? styles.bannerTall : ""}`}>
      <motion.img
        style={{ y }}
        src={image}
        alt=""
        className={styles.image}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <motion.p
          className={styles.kicker}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {kicker}
        </motion.p>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className={styles.lead}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
        >
          {lead}
        </motion.p>
        {actions && actions.length > 0 ? (
          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
          >
            {actions.map((action) => {
              const className =
                action.variant === "secondary"
                  ? styles.secondary
                  : styles.primary;
              const isExternal =
                /^(https?:|tel:|mailto:|#)/.test(action.to);

              if (isExternal) {
                return (
                  <a
                    key={action.to + action.label}
                    href={action.to}
                    className={className}
                  >
                    {action.label}
                  </a>
                );
              }

              return (
                <Link
                  key={action.to + action.label}
                  to={action.to}
                  className={className}
                >
                  {action.label}
                </Link>
              );
            })}
          </motion.div>
        ) : null}
        {children}
      </div>
    </section>
  );
};

export default PageBanner;
