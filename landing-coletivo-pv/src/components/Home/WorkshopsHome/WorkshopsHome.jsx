import WorkshopCardHome from "../WorkshopCardHome/WorkshopCardHome";
import { workshops } from "../../../data/activities";
import styles from "./WorkshopsHome.module.css";

function WorkshopsHome() {
  return (
    <div className={styles.workshopsHomeContainer}>
      <h2 className={styles.workshopsHomeTitle}>O que fazemos</h2>

      <div className={styles.workshopsHomeCardsContainer}>
        {workshops.map((workshop) => (
          <WorkshopCardHome key={workshop.name} activityName={workshop.name} />
        ))}
      </div>
    </div>
  );
}

export default WorkshopsHome;
