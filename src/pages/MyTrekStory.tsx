import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  MapPin,
  Mountain,
  X,
  Calendar,
  Gauge,
} from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import styles from "./MyTrekStory.module.css";
import bannerImage from "../assets/images/common/mountain.jpg";
import {
  trekStoryChapters,
  trekStoryGallery,
} from "../data/trekStories";
import { fadeUp, stagger } from "../motion/variants";

const MountainSilhouette = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 400 160"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      fill="rgba(0,0,0,0.28)"
      d="M0 160V88L48 52l36 28 44-56 40 42 52-70 56 62 48-38 76 70V160H0Z"
    />
    <path
      fill="rgba(0,0,0,0.42)"
      d="M0 160V110l60 10 34-44 50 36 46-58 58 48 42-30 50 38 60-20V160H0Z"
    />
  </svg>
);

const IntroMountains = () => (
  <svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="skyFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#0f766e" stopOpacity="0.05" />
      </linearGradient>
    </defs>
    <rect width="520" height="280" fill="url(#skyFade)" />
    <circle cx="410" cy="68" r="28" fill="#fbbf24" opacity="0.85" />
    <path
      fill="#134e4a"
      d="M0 280V168L70 110l55 48 70-98 65 72 80-110 75 90 65-50 40 40V280H0Z"
    />
    <path
      fill="#0f766e"
      d="M0 280V198l90 12 48-58 62 48 58-78 72 62 52-40 68 50 70-18V280H0Z"
    />
    <path
      fill="#115e59"
      opacity="0.9"
      d="M0 280V230l120 8 40-36 55 30 50-48 60 40 45-24 70 32 80-10V280H0Z"
    />
    <path
      fill="none"
      stroke="#5eead4"
      strokeWidth="1.5"
      strokeDasharray="6 8"
      d="M40 210C110 180 160 150 210 130C280 100 330 95 390 120C440 140 470 170 500 200"
    />
  </svg>
);

const MyTrekStory = () => {
  const [activeId, setActiveId] = useState(trekStoryChapters[0].id);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const chapter =
    trekStoryChapters.find((item) => item.id === activeId) ??
    trekStoryChapters[0];

  const lightboxItem =
    trekStoryGallery.find((item) => item.id === lightboxId) ?? null;

  const toneClass = (tone: string) => {
    switch (tone) {
      case "dawn":
        return styles.galleryToneDawn;
      case "pass":
        return styles.galleryTonePass;
      case "camp":
        return styles.galleryToneCamp;
      case "lake":
        return styles.galleryToneLake;
      case "group":
        return styles.galleryToneGroup;
      default:
        return styles.galleryToneDusk;
    }
  };

  return (
    <div className={styles.page}>
      <PageBanner
        kicker="Field notes"
        title="My Trek Story"
        lead="Photos, passes, and the Himachal days that shaped Treki Nik — tap a peak, open a frame, walk the story."
        image={bannerImage}
        tall
        actions={[
          { label: "Browse treks", to: "/treks", variant: "primary" },
          { label: "Plan yours", to: "/contact", variant: "secondary" },
        ]}
      />

      <section className={styles.intro}>
        <div className={styles.container}>
          <motion.div
            className={styles.introGrid}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeUp}>
              <p className={styles.kicker}>From the trail</p>
              <h2 className={styles.sectionTitle}>
                A founder’s map of the mountains we keep returning to
              </h2>
              <p className={styles.lead}>
                This page is a living scrapbook — real stories now, real photos
                soon. For now each frame is a mountain placeholder ready for
                Nishant’s trek archive.
              </p>
              <div className={styles.introMeta}>
                <span className={styles.chip}>
                  <Mountain size={14} />
                  Himachal only
                </span>
                <span className={styles.chip}>
                  <Camera size={14} />
                  Photo placeholders
                </span>
                <span className={styles.chip}>
                  <MapPin size={14} />
                  Mandi base
                </span>
              </div>
            </motion.div>

            <motion.div className={styles.mountainArt} variants={fadeUp}>
              <span className={`${styles.cloud} ${styles.cloudOne}`} />
              <span className={`${styles.cloud} ${styles.cloudTwo}`} />
              <IntroMountains />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={styles.journey}>
        <div className={styles.container}>
          <div className={styles.journeyHeader}>
            <p className={styles.kicker}>Interactive journey</p>
            <h2 className={styles.sectionTitle}>Choose a peak</h2>
            <p className={styles.lead}>
              Each chapter opens a trail memory — altitude, season, and the
              lesson that stuck.
            </p>
          </div>

          <div className={styles.peakRail} role="tablist" aria-label="Trek chapters">
            {trekStoryChapters.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.peakBtn} ${
                    active ? styles.peakBtnActive : ""
                  }`}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className={styles.peakAltitude}>{item.altitude}</span>
                  <span className={styles.peakName}>{item.peak}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              className={styles.chapterPanel}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className={styles.chapterCopy}>
                <div className={styles.chapterInner}>
                  <p className={styles.mood}>{chapter.mood}</p>
                  <h3 className={styles.chapterTitle}>{chapter.title}</h3>
                  <p className={styles.chapterExcerpt}>{chapter.excerpt}</p>

                  <div className={styles.chapterFacts}>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>
                        <Gauge size={12} /> Altitude
                      </span>
                      <span className={styles.factValue}>{chapter.altitude}</span>
                    </div>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>
                        <Calendar size={12} /> Season
                      </span>
                      <span className={styles.factValue}>{chapter.season}</span>
                    </div>
                    <div className={styles.fact}>
                      <span className={styles.factLabel}>
                        <MapPin size={12} /> Duration
                      </span>
                      <span className={styles.factValue}>{chapter.days}</span>
                    </div>
                  </div>

                  {chapter.story.map((para) => (
                    <p key={para.slice(0, 24)} className={styles.storyPara}>
                      {para}
                    </p>
                  ))}
                </div>
              </article>

              <div className={styles.chapterMedia}>
                <div className={styles.heroPlaceholder}>
                  <span className={styles.sun} />
                  <MountainSilhouette className={styles.silhouette} />
                  <span className={styles.placeholderHint}>Photo soon</span>
                  <span className={styles.placeholderLabel}>
                    {chapter.peak} — hero frame
                  </span>
                </div>
                <div className={styles.stackRow}>
                  <div className={styles.stackPlaceholder}>
                    <MountainSilhouette className={styles.silhouette} />
                    <span className={styles.placeholderHint}>Placeholder</span>
                    <span className={styles.placeholderLabel}>Camp light</span>
                  </div>
                  <div className={styles.stackPlaceholder}>
                    <MountainSilhouette className={styles.silhouette} />
                    <span className={styles.placeholderHint}>Placeholder</span>
                    <span className={styles.placeholderLabel}>Trail detail</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.galleryHeader}>
            <div>
              <p className={styles.kicker}>Photo wall</p>
              <h2 className={styles.sectionTitle}>Frames from the trail</h2>
            </div>
            <p className={styles.galleryHint}>
              Mountain placeholders for now — tap any tile to preview. Swap in
              real trek photos when ready.
            </p>
          </div>

          <motion.div
            className={styles.galleryGrid}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {trekStoryGallery.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUp}
                className={`${styles.galleryCard} ${toneClass(item.tone)} ${
                  lightboxId === item.id ? styles.galleryCardActive : ""
                }`}
                onClick={() => setLightboxId(item.id)}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
              >
                <MountainSilhouette className={styles.silhouette} />
                <span className={styles.placeholderHint}>Mountain placeholder</span>
                <div className={styles.galleryCaption}>
                  <strong>{item.label}</strong>
                  <span>{item.caption}</span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={styles.note}>
        <div className={styles.container}>
          <div className={styles.noteCard}>
            <div className={styles.noteInner}>
              <p className={styles.quote}>
                “The best stories aren’t the hardest summits — they’re the days
                a group turns around together, then comes back stronger.”
              </p>
              <p className={styles.quoteBy}>— Nishant Kumar, Treki Nik</p>
              <div className={styles.ctaRow}>
                <Link to="/treks" className={styles.ctaPrimary}>
                  See Himachal treks
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className={styles.ctaSecondary}>
                  Share your trek story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxId(null)}
          >
            <motion.div
              className={`${styles.lightboxCard} ${toneClass(lightboxItem.tone)}`}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.lightboxClose}
                aria-label="Close photo"
                onClick={() => setLightboxId(null)}
              >
                <X size={18} />
              </button>
              <MountainSilhouette className={styles.silhouette} />
              <span className={styles.sun} />
              <span className={styles.placeholderHint}>Photo placeholder</span>
              <div className={styles.galleryCaption}>
                <strong>{lightboxItem.label}</strong>
                <span>{lightboxItem.caption}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyTrekStory;
