import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { getBlogBySlug, getRelatedPosts } from "../data/blogs";
import { fadeUp, stagger } from "../motion/variants";
import styles from "./BlogDetail.module.css";

const BlogDetail = () => {
  const { slug } = useParams();
  const post = slug ? getBlogBySlug(slug) : undefined;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 90]);
  const related = slug ? getRelatedPosts(slug) : [];

  if (!post) {
    return (
      <div className={styles.missing}>
        <div>
          <h1>Story not found</h1>
          <p>That trail note may have moved.</p>
          <Link to="/blogs">Back to all stories</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <motion.img
          style={{ y }}
          src={post.image}
          alt={post.title}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Link to="/blogs" className={styles.back}>
            <ArrowLeft size={16} /> All stories
          </Link>
          <motion.p
            className={styles.category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {post.category}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            {post.title}
          </motion.h1>
          <motion.div
            className={styles.meta}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
          >
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.readTime} read</span>
          </motion.div>
        </div>
      </section>

      <motion.article
        className={styles.article}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {post.sections.map((section) => (
          <motion.div key={section.text} variants={fadeUp}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            <p>{section.text}</p>
          </motion.div>
        ))}
      </motion.article>

      <motion.div
        className={styles.cta}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <strong>Want to walk this landscape?</strong>
          <p>We run small Himachal groups with local logistics handled.</p>
        </div>
        <Link to="/contact">Plan this trek</Link>
      </motion.div>

      <section className={styles.related}>
        <h3>Keep reading</h3>
        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <motion.div key={item.slug} whileHover={{ y: -8 }}>
              <Link to={`/blogs/${item.slug}`} className={styles.relatedCard}>
                <img src={item.image} alt={item.title} />
                <div>
                  <p className={styles.category}>{item.category}</p>
                  <h4>{item.title}</h4>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
