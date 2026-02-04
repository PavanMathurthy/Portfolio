import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                Pavan<span>.dev</span>
            </div>
            <div className={styles.menuBtn} onClick={toggleMenu}>
                {isOpen ? <FaTimes /> : <FaBars />}
            </div>
            <ul className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
                <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
                <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
                <li><a href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
                <li><a href="#experience" onClick={() => setIsOpen(false)}>Experience</a></li>
                <li><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
                <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;
