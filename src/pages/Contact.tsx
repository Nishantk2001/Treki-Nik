import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MapPin,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import { treks } from "../data/treks";
import { fadeUp, stagger } from "../motion/variants";
import styles from "./Contact.module.css";
import Mountain from "../assets/images/common/mountain.jpg";

const contactChannels = [
  {
    icon: Phone,
    title: "Call / WhatsApp",
    lines: ["+91 82191 48539", "+91 78766 57726"],
    href: "tel:+918219148539",
    action: "Call now",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@treki-nik.com", "bookings@treki-nik.com"],
    href: "mailto:info@treki-nik.com",
    action: "Send email",
  },
  {
    icon: Clock,
    title: "Office hours",
    lines: ["Mon–Fri 9:00 AM – 6:00 PM", "Sat 10:00 AM – 4:00 PM"],
    href: "#enquiry",
    action: "Ask a question",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        destination: "",
        travelDate: "",
        travelers: "",
        message: "",
      });
    }, 3200);
  };

  const featuredTreks = treks.slice(0, 4);

  return (
    <div className={styles.page}>
      <PageBanner
        kicker="Contact"
        title="Plan your Himachal trek"
        lead="Share your dates and group size — we’ll confirm the grade, season window, and packing list."
        image={Mountain}
        tall
        actions={[
          { label: "Send enquiry", to: "#enquiry" },
          { label: "Browse treks", to: "/treks", variant: "secondary" },
        ]}
      />

      <section className={styles.channels}>
        <div className={styles.container}>
          <motion.div
            className={styles.channelGrid}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            {contactChannels.map((channel) => (
              <motion.a
                key={channel.title}
                href={channel.href}
                className={styles.channelCard}
                variants={fadeUp}
                whileHover={{ y: -6 }}
              >
                <div className={styles.channelIcon}>
                  <channel.icon size={20} />
                </div>
                <h3>{channel.title}</h3>
                {channel.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <span className={styles.channelAction}>
                  {channel.action}
                  <ArrowRight size={14} />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={styles.mainSection} id="enquiry">
        <div className={styles.container}>
          <div className={styles.mainGrid}>
            <motion.div
              className={styles.formPanel}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className={styles.kicker}>Enquiry form</p>
              <h2 className={styles.sectionTitle}>Tell us about your trip</h2>
              <p className={styles.lead}>
                We usually reply within 24 hours with availability and next
                steps.
              </p>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    className={styles.success}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <CheckCircle size={36} />
                    <h3>Message sent</h3>
                    <p>
                      Thanks — we’ll get back to you shortly with trek options
                      and dates.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className={styles.form}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className={styles.formRow}>
                      <label className={styles.field}>
                        <span>Full name *</span>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Your name"
                        />
                      </label>
                      <label className={styles.field}>
                        <span>Email *</span>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="you@email.com"
                        />
                      </label>
                    </div>

                    <div className={styles.formRow}>
                      <label className={styles.field}>
                        <span>Phone</span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 ..."
                        />
                      </label>
                      <label className={styles.field}>
                        <span>Preferred trek</span>
                        <select
                          name="destination"
                          value={formData.destination}
                          onChange={handleInputChange}
                        >
                          <option value="">Select a trek</option>
                          {treks.map((trek) => (
                            <option key={trek.slug} value={trek.slug}>
                              {trek.name}
                            </option>
                          ))}
                          <option value="custom">Custom Himachal itinerary</option>
                        </select>
                      </label>
                    </div>

                    <div className={styles.formRow}>
                      <label className={styles.field}>
                        <span>Travel date</span>
                        <input
                          type="date"
                          name="travelDate"
                          value={formData.travelDate}
                          onChange={handleInputChange}
                        />
                      </label>
                      <label className={styles.field}>
                        <span>Group size</span>
                        <select
                          name="travelers"
                          value={formData.travelers}
                          onChange={handleInputChange}
                        >
                          <option value="">Select</option>
                          <option value="1">1 traveler</option>
                          <option value="2">2 travelers</option>
                          <option value="3-5">3–5 travelers</option>
                          <option value="6-10">6–10 travelers</option>
                          <option value="10+">10+ travelers</option>
                        </select>
                      </label>
                    </div>

                    <label className={styles.field}>
                      <span>Message *</span>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        required
                        placeholder="Fitness level, preferred month, private vs fixed departure..."
                      />
                    </label>

                    <button type="submit" className={styles.submit}>
                      <Send size={16} />
                      Send enquiry
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.aside
              className={styles.sidePanel}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className={styles.officeCard}>
                <p className={styles.kicker}>Location</p>
                <h3>Treki Nik · Mandi</h3>
                <p className={styles.officeLine}>
                  <MapPin size={16} />
                  Mandi, Himachal Pradesh
                </p>
                <p className={styles.officeCopy}>
                  Based in Mandi, Himachal — close to Prashar, Kullu, and Kangra
                  trailheads. Meet points for each trek are confirmed when you
                  book.
                </p>
                <div className={styles.quickActions}>
                  <a href="tel:+918219148539" className={styles.quickPrimary}>
                    <Phone size={15} />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/918219148539?text=${encodeURIComponent(
                      "Hi Treki Nik! I'd like to know more about your Himachal treks. Please share upcoming dates and availability.",
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.quickSecondary}
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className={styles.mapCard}>
                <iframe
                  src="https://www.google.com/maps?q=Mandi,+Himachal+Pradesh,+India&z=13&output=embed"
                  className={styles.map}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mandi, Himachal Pradesh"
                />
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className={styles.treksSection}>
        <div className={styles.container}>
          <div className={styles.treksHeader}>
            <div>
              <p className={styles.kicker}>Not sure which trail?</p>
              <h2 className={styles.sectionTitle}>Popular Himachal starts</h2>
            </div>
            <Link to="/treks" className={styles.viewAll}>
              View all treks
              <ArrowRight size={16} />
            </Link>
          </div>

          <motion.div
            className={styles.trekGrid}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {featuredTreks.map((trek) => (
              <motion.div key={trek.slug} variants={fadeUp} whileHover={{ y: -6 }}>
                <Link to={`/treks/${trek.slug}`} className={styles.trekCard}>
                  <img src={trek.image} alt={trek.name} />
                  <div className={styles.trekShade} />
                  <div className={styles.trekBody}>
                    <span>
                      {trek.difficulty} · {trek.duration}
                    </span>
                    <h3>{trek.name}</h3>
                    <p>{trek.tagline}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
