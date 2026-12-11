import type { ReactNode } from "react";
import PageBanner from "../components/common/PageBanner";
import styles from "./InfoPages.module.css";

interface InfoLayoutProps {
  kicker: string;
  title: string;
  lead: string;
  image: string;
  children: ReactNode;
}

const InfoLayout = ({ kicker, title, lead, image, children }: InfoLayoutProps) => {
  return (
    <div className={styles.page}>
      <PageBanner kicker={kicker} title={title} lead={lead} image={image} />
      <div className={styles.body}>{children}</div>
    </div>
  );
};

export default InfoLayout;
