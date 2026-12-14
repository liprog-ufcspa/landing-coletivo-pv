import styles from './EventCardHome.module.css'

function EventCardHome({ name, time, date, location }) {    
    return (
      <div className={styles.cardEventContainer}>
        <div className={styles.dateContent}>
          <p className={styles.dateDay}>{date.getDate()}</p>
          <p className={styles.dateMonth}>
            {date.toLocaleString("pt-BR", { month: "short" }).replace(/\.$/, '').toUpperCase()}
          </p>
        </div>

        <div className={styles.eventsInfoContainer}>
          <p className={styles.eventName}>{name}</p>
          <p className={styles.eventTime}>{time} · {location}</p>
        </div>
      </div>
    );
}

export default EventCardHome