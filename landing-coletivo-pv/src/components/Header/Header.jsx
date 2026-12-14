import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/Logo_pv.png";
import { useState } from "react";

function Header() {
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  return (
    <header className={`${styles.header} stripe-bottom`}>
      <nav className={styles.nav}>
        <div className={styles.brand}>
          <div className={styles.pvLogo}>
            <p>PV</p>
          </div>
          <p>COLETIVO PRETA VELHA</p>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          aria-label={isMenuOpened ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpened}
          onClick={() => setIsMenuOpened((aberto) => !aberto)}
        >
          <span aria-hidden="true" />
        </button>

        <div className={styles.links} data-open={isMenuOpened}>
          <Link to="/" onClick={() => setIsMenuOpened(false)}>
            Início
          </Link>
          <Link to="/oficinas" onClick={() => setIsMenuOpened(false)}>
            Oficinas
          </Link>
          <Link to="/eventos" onClick={() => setIsMenuOpened(false)}>
            Eventos
          </Link>

          {/* TODO: Decidir para onde esse botão vai levar */}
          <button className={`cta-button ${styles.helpButton}`} onClick={() => setIsMenuOpened(false)}>
            Como ajudar
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
