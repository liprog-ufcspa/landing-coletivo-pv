import { events } from '../../../data/activities'
import EventCardHome from '../EventCardHome/EventCardHome';
import styles from './EventsHome.module.css'
import { Link } from "react-router-dom";

function EventsHome() {
    return (
      <div className={styles.eventsHomeContainer}>
        <h2 className={styles.eventsHomeTitle}>Próximos eventos</h2>

        <div className={styles.eventsCardContainer}>
          {events.map((event) => (
            <EventCardHome
              name={event.name}
              time={event.time}
              date={event.date}
              location={event.location}
            />
          ))}
        </div>

        <Link to="/eventos" className={`cta-button ${styles.seeEventsButton}`}>
          Ver todos os eventos
        </Link>
      </div>
    );
}

export default EventsHome