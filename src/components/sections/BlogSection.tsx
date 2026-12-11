import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { blogPosts } from "../../data/blogs";
import styles from "./BlogSection.module.css";

const BlogSection: React.FC = () => {
  const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const regularPosts = blogPosts
    .filter((post) => post.slug !== featuredPost.slug)
    .slice(0, 3);

  return (
    <section className={styles.blogSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <p className={styles.kicker}>From the trail</p>
            <Link to="/blogs" className={styles.viewAll}>
              View all stories
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.headerBody}>
            <h2 className={styles.mainHeading}>
              Latest travel notes & trek tips
            </h2>
            <p className={styles.description}>
              Field notes from Himachal — lakes, passes, packing, and the right
              month to walk.
            </p>
          </div>
        </div>

        <div className={styles.blogGrid}>
          {featuredPost && (
            <motion.div
              className={styles.featuredPost}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <Link
                to={`/blogs/${featuredPost.slug}`}
                className={styles.featuredLink}
              >
                <div className={styles.featuredImage}>
                  <img src={featuredPost.image} alt={featuredPost.title} />
                  <div className={styles.featuredOverlay}>
                    <span className={styles.featuredBadge}>
                      {featuredPost.category}
                    </span>
                    <h3 className={styles.featuredTitle}>
                      {featuredPost.title}
                    </h3>
                    <p className={styles.featuredExcerpt}>
                      {featuredPost.excerpt}
                    </p>
                    <span className={styles.readMoreButton}>
                      Read more
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          <div className={styles.regularPosts}>
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                className={styles.blogCard}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <Link to={`/blogs/${post.slug}`} className={styles.cardLink}>
                  <div className={styles.cardImage}>
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div className={styles.cardContent}>
                    <div className={styles.cardMeta}>
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{post.title}</h3>
                    <p className={styles.cardExcerpt}>{post.excerpt}</p>
                    <span className={styles.cardReadMore}>
                      Read more
                      <ArrowRight size={14} />
                    </span>
                  </div>
                  <span className={styles.cardIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
