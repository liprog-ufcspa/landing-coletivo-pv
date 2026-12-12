import styles from './Footer.module.css'

function Footer() {
    return (
        <footer className="stripe-top">
            <div className={styles.footerContainer}>
                <div className={styles.titleContainer}>
                    <p className={styles.title}>Coletivo Preta Velha</p>
                    <p>Por todas e todos nós.</p>
                </div>
                <div className={styles.infoContainer}>
                    <p>Rua Gabriel Fialho Camargo, 50, Santa Tereza</p>
                    <p>(55) 98401-3451 · (51) 99600-8016</p>
                    <p> @coletivopretavelha</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer
