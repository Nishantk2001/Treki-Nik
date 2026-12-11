import InfoLayout from "./InfoLayout";
import styles from "./InfoPages.module.css";
import hero from "../assets/images/treks/triund/1.jpeg";

const Terms = () => {
  return (
    <InfoLayout
      kicker="Legal"
      title="Terms & conditions"
      lead="The simple rules for booking a Treki Nik Himachal trek."
      image={hero}
    >
      <div className={styles.block}>
        <h2>Bookings</h2>
        <p>
          A trek is held once we confirm dates in writing and receive the agreed
          advance. Remaining balance is due before the meeting date listed on
          your brief.
        </p>
      </div>
      <div className={styles.block}>
        <h2>Weather & safety</h2>
        <p>
          Mountain weather can close a pass. If we cancel for safety, we offer a
          date change or a fair refund of unused trail costs. You must follow
          guide instructions on the trail.
        </p>
      </div>
      <div className={styles.block}>
        <h2>Your responsibility</h2>
        <p>
          Bring fitness honest enough for the grade on the trek page, valid ID,
          and personal medication. Travel insurance is strongly recommended for
          high-altitude itineraries.
        </p>
      </div>
    </InfoLayout>
  );
};

export default Terms;
