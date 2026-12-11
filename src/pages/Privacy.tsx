import InfoLayout from "./InfoLayout";
import styles from "./InfoPages.module.css";
import hero from "../assets/images/treks/kareri-lake/1.jpeg";

const Privacy = () => {
  return (
    <InfoLayout
      kicker="Legal"
      title="Privacy policy"
      lead="How Treki Nik handles the details you share when you enquire or join a trek."
      image={hero}
    >
      <div className={styles.block}>
        <h2>What we collect</h2>
        <p>
          Name, phone, email, trek interest, travel dates, and group size from
          the contact and newsletter forms. We use this only to reply, confirm
          bookings, and send trail updates you asked for.
        </p>
      </div>
      <div className={styles.block}>
        <h2>What we do not do</h2>
        <p>
          We do not sell your data. Payment details, when used, go through the
          payment provider — we do not store full card numbers on this site.
        </p>
      </div>
      <div className={styles.block}>
        <h2>Contact</h2>
        <p>
          Questions: info@treki-nik.com. Treki Nik, Chandigarh / Mohali, 160055.
        </p>
      </div>
    </InfoLayout>
  );
};

export default Privacy;
