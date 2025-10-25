import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.footerText}>© CodewithSanthosh</p>
      <p className={styles.footerText}>
        LinkedIn: <a href="https://www.linkedin.com/in/santhosh-kumar-a7a7761b1/" target="_blank" rel="noopener noreferrer">santhosh-kumar-a7a7761b1</a>
      </p>
      <p className={styles.footerText}>
        GitHub: <a href="https://github.com/SanthoshKumar9618" target="_blank" rel="noopener noreferrer">SanthoshKumar9618</a>
      </p>
    </footer>
  );
};

export default Footer;