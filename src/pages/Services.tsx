import { motion } from "framer-motion";
import InfoLayout from "./InfoLayout";
import styles from "./InfoPages.module.css";
import hero from "../assets/images/common/img2.jpg";

const services = [
  {
    title: "Fixed Himachal departures",
    text: "Small-group dates for Triund, Kheerganga, Hampta Pass, Kareri Lake and more — tents, meals, and a lead guide included.",
  },
  {
    title: "Private & family treks",
    text: "Your dates, your pace. We tailor load, camps, and difficulty for families or a tight friend group.",
  },
  {
    title: "Custom itineraries",
    text: "Link Kinnaur, Parvati Valley, and Kangra with road days that actually make sense, not a copy-paste circuit.",
  },
  {
    title: "Gear & briefing",
    text: "Packing lists, rental help in Manali or Dharamshala, and a pre-trek call so nobody shows up in city sneakers.",
  },
];

const Services = () => {
  return (
    <InfoLayout
      kicker="What we do"
      title="Trek services"
      lead="Guided Himachal walking — from a first ridge night to a five-day pass."
      image={hero}
    >
      <div className={styles.services}>
        {services.map((item) => (
          <motion.div
            key={item.title}
            className={styles.block}
            whileHover={{ y: -6 }}
          >
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </motion.div>
        ))}
      </div>
    </InfoLayout>
  );
};

export default Services;
