import styles from './Contact.module.css';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>
                <span className={styles.subtitle}>What's Next?</span>
                <h2 className={styles.title}>Get In Touch</h2>
                <p className={styles.text}>
                    Ideally, I'm currently looking for new opportunities, and my inbox is always open. Whether you have a question, a project to discuss, or just want to say hi, I'll try my best to get back to you!
                </p>

                <a href="mailto:pavan.mathurthy@gmail.com" className={styles.btn}>
                    Say Hello
                </a>

                <div className={styles.socialParams}>
                    <a href="mailto:pavan.mathurthy@gmail.com" className={styles.socialLink} aria-label="Email">
                        <FaEnvelope />
                    </a>
                    {/* Add GitHub/LinkedIn links if available later */}
                    <a href="#" className={styles.socialLink} aria-label="GitHub">
                        <FaGithub />
                    </a>
                    <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                        <FaLinkedin />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
