import styles from './HeroSection.module.css'
import comunidade from '../../assets/foto_comunidade.webp'

function HeroSection() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 id={styles.heroTitle}>Por todas e <br /> todos nós.</h1>
                <p className={styles.text}>Unidos por democracia, justiça de gênero e <br /> climática. Combatendo a violência e a fome.</p>
                <div className={styles.buttonContainer}>
                    <button className={styles.heroBtn} id={styles.learnMoreBtn}>Conheça as oficinas</button>
                    <button className={styles.heroBtn} id={styles.howToHelpBtn}>Como ajudar</button>
                </div>
            </div>

            <img className={styles.communityImage} src={comunidade} alt="Foto da comunidade" />
        </div>
    );
}

export default HeroSection