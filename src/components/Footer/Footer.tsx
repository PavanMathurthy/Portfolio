import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p className={styles.copy}>
                Designed & Built by <a href="#">Pavan Kalyan Matturty</a>
            </p>
            <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;
