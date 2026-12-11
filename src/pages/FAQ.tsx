import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import InfoLayout from "./InfoLayout";
import styles from "./InfoPages.module.css";
import hero from "../assets/images/common/mountain.jpg";

const faqs = [
  {
    q: "Are these treks only in Himachal?",
    a: "Yes. Treki Nik currently runs guided treks in Himachal Pradesh — Kangra, Kullu, Mandi, Kinnaur and nearby high lakes.",
  },
  {
    q: "Do I need prior trekking experience?",
    a: "Triund, Prashar and Kheerganga are built for first-timers. Hampta Pass and Bhrigu Lake need decent fitness and some altitude comfort.",
  },
  {
    q: "What is included in the price?",
    a: "Grouped departures include camping, meals on trail, local guides, and permits where required. Transport from the meeting point is listed on each trek page.",
  },
  {
    q: "How do I book?",
    a: "Use the Contact page with your dates and group size. We confirm availability, a packing list, and a small advance to hold the departure.",
  },
  {
    q: "What about safety and weather?",
    a: "We turn around if the pass is unsafe. Groups stay small, and high camps carry spare layers and a basic medical kit.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <InfoLayout
      kicker="Help"
      title="Trek FAQs"
      lead="Straight answers for first Himalayan nights and high Himachal passes."
      image={hero}
    >
      {faqs.map((item, index) => (
        <button
          key={item.q}
          className={styles.faqItem}
          onClick={() => setOpen(open === index ? -1 : index)}
        >
          <div className={styles.faqHead}>
            {item.q}
            <motion.span animate={{ rotate: open === index ? 180 : 0 }}>
              <ChevronDown size={18} />
            </motion.span>
          </div>
          <AnimatePresence>
            {open === index ? (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                {item.a}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </button>
      ))}
    </InfoLayout>
  );
};

export default FAQ;
