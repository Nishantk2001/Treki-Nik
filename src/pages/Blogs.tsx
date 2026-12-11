import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { blogCategories, blogPosts } from "../data/blogs";
import { fadeUp, stagger } from "../motion/variants";
import PageBanner from "../components/common/PageBanner";
import styles from "./Blogs.module.css";
import heroImg from "../assets/images/common/mountain.jpg";

const Blogs = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase().trim());
    });
  }, [category, query]);

  const featured = filtered.find((post) => post.featured) ?? filtered[0];
  const rest = filtered.filter((post) => post.slug !== featured?.slug);

  return (
    <div className={styles.page}>
      <PageBanner
        kicker="Field notes from the trail"
        title="Stories from Himachal"
        lead="Season windows, quiet lakes, packing lists, and the treks we actually walk — written for people who want the mountain, not the brochure."
        image={heroImg}
        tall
        actions={[
          { label: "Browse treks", to: "/treks", variant: "secondary" },
          { label: "Plan a trip", to: "/contact" },
        ]}
      />

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treks, seasons, packing..."
          />
        </label>
        <div className={styles.filters}>
          {blogCategories.map((item) => (
            <motion.button
              key={item}
              className={category === item ? styles.chipActive : styles.chip}
              onClick={() => setCategory(item)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {item}
            </motion.button>
          ))}
        </div>
      </div>

      <div className={styles.gridWrap}>
        <AnimatePresence mode="wait">
          {featured ? (
            <motion.div
              key={`${category}-${query}`}
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeUp}>
                <Link to={`/blogs/${featured.slug}`} className={styles.featured}>
                  <motion.img
                    src={featured.image}
                    alt={featured.title}
                    className={styles.featuredImg}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className={styles.featuredBody}>
                    <div className={styles.meta}>
                      <span className={styles.category}>{featured.category}</span>
                      <span>{featured.date}</span>
                      <span>{featured.readTime} read</span>
                    </div>
                    <h2>{featured.title}</h2>
                    <p>{featured.excerpt}</p>
                    <span className={styles.readMore}>
                      Read story <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>

              <motion.div className={styles.grid} variants={stagger}>
                {rest.map((post) => (
                  <motion.div key={post.slug} variants={fadeUp} layout>
                    <Link to={`/blogs/${post.slug}`} className={styles.card}>
                      <div className={styles.cardImgWrap}>
                        <motion.img
                          src={post.image}
                          alt={post.title}
                          className={styles.cardImg}
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.45 }}
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <div className={styles.meta}>
                          <span className={styles.category}>{post.category}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <span className={styles.readMore}>
                          Read more <ArrowRight size={14} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            <p className={styles.empty}>No stories match that search yet.</p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Blogs;
