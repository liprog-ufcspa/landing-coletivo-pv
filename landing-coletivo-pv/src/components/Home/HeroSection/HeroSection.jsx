import styles from './HeroSection.module.css'
import { Link } from "react-router-dom";
import comunidade from '../../../assets/foto_comunidade.webp'

function HeroSection() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Por todas e <br /> todos nós.</h1>
                <p className={styles.text}>Unidos por democracia, justiça de gênero e <br /> climática. Combatendo a violência e a fome.</p>
                <div className={styles.buttonContainer}>
                    <Link to="/oficinas" className={`cta-button ${styles.learnMoreButton}`}>Conheça as oficinas</Link>

                    {/*TODO: Definir aonde esse botão vai levar */}
                    <button className={`cta-button ${styles.helpButton}`}>Como ajudar</button>
                </div>
            </div>

            <img className={styles.communityImage} src={comunidade} alt="Foto da comunidade" />
        </div>
    );
}

export default HeroSection
