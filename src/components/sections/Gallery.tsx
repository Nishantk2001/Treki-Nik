import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import styles from "./Gallery.module.css";
import RoseValley from "../../assets/images/common/RoseVally.jpeg";
import TriundTrek from "../../assets/images/treks/triund/legacy.jpg";
import YullaKanda from "../../assets/images/treks/yulla-kanda/1.jpg";
import Kheergangatrek from "../../assets/images/treks/kheerganga/1.jpg";

const Gallery: React.FC = () => {
  const destinations = [
    {
      id: 1,
      title: "Prashar Lake",
      location: "Mandi, Himachal",
      image: RoseValley,
      size: "large",
      slug: "prashar-lake",
    },
    {
      id: 2,
      title: "Triund Trek",
      location: "Dharamshala, Kangra",
      image: TriundTrek,
      size: "medium",
      slug: "triund",
    },
    {
      id: 3,
      title: "Yulla Kanda",
      location: "Kinnaur",
      image: YullaKanda,
      size: "medium",
      slug: "yulla-kanda",
    },
    {
      id: 4,
      title: "Kheerganga trek",
      location: "Kullu",
      image: Kheergangatrek,
      size: "wide",
      slug: "kheerganga",
    },
  ];

  return (
    <section className={styles.gallerySection}>
      <div className={styles.container}>
        <div className={styles.galleryGrid}>
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/treks/${destination.slug}`}
              className={`${styles.galleryItem} ${styles[destination.size]}`}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={destination.image}
                  alt={destination.title}
                  className={styles.image}
                />
                <div className={styles.overlay}></div>

                <div className={styles.content}>
                  <div className={styles.textContent}>
                    <h3 className={styles.title}>{destination.title}</h3>
                    <p className={styles.location}>{destination.location}</p>
                  </div>

                  <span className={styles.exploreButton}>
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
