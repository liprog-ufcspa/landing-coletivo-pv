import styles from './WorkshopCardHome.module.css'

function WorkshopCardHome({activityName}) {
    return (
        <div className={styles.cardContainer}>
            <div className={styles.activityInitial}>
                <p>{activityName[0]}</p>
            </div>
            <p className={styles.activityName}>{activityName}</p>

            {/*TODO:  Decidir aonde esse botão vai levar*/}
            <a href='' className={styles.learnMoreLink}>Saiba mais</a>
        </div>
    );   
}

export default WorkshopCardHome