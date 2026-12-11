import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import styles from "./Footer.module.css";
import Logo from "../../assets/images/brand/trekinik.png";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setJoined(true);
    setEmail("");
    window.setTimeout(() => setJoined(false), 2500);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.topo} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <Link to="/" className={styles.logoLink}>
              <img src={Logo} alt="Treki Nik" className={styles.logoImage} />
            </Link>
            <p className={styles.tagline}>
              Himachal treks from Mandi — small groups, honest grades, trails we
              actually walk.
            </p>
            <div className={styles.contactLines}>
              <a href="tel:+918219148539" className={styles.contactLine}>
                <Phone size={15} />
                +91 82191 48539
              </a>
              <a href="mailto:info@treki-nik.com" className={styles.contactLine}>
                <Mail size={15} />
                info@treki-nik.com
              </a>
              <p className={styles.contactLine}>
                <MapPin size={15} />
                Mandi, Himachal Pradesh
              </p>
            </div>
            <div className={styles.socialLinks}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="mailto:info@treki-nik.com"
                className={styles.socialLink}
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className={styles.linksBlock}>
            <h4 className={styles.sectionTitle}>Explore</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/treks" className={styles.footerLink}>
                  All Treks
                </Link>
              </li>
              <li>
                <Link to="/blogs" className={styles.footerLink}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.footerLink}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/my-trek-story" className={styles.footerLink}>
                  My Trek Story
                </Link>
              </li>
              <li>
                <Link to="/services" className={styles.footerLink}>
                  Services
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.linksBlock}>
            <h4 className={styles.sectionTitle}>Support</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/faq" className={styles.footerLink}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/career" className={styles.footerLink}>
                  Career
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={styles.footerLink}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={styles.footerLink}>
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.newsletterBlock}>
            <h4 className={styles.sectionTitle}>Trail notes</h4>
            <p className={styles.newsletterDescription}>
              Season windows, new Himachal dates, and packing lists — no spam.
            </p>
            {joined ? (
              <p className={styles.joined}>You’re on the list. See you on trail.</p>
            ) : (
              <form onSubmit={handleSubmit} className={styles.newsletterForm}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className={styles.emailInput}
                  required
                />
                <button type="submit" className={styles.signupButton}>
                  Join
                  <ArrowRight size={15} />
                </button>
              </form>
            )}
            <Link to="/contact" className={styles.planCta}>
              Plan a trek
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Treki Nik · Founded by Nishant Kumar
          </p>
          <div className={styles.bottomLinks}>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
