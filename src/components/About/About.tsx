import styles from './About.module.css';
import profileImg from '../../assets/PavanProfile.png';

const About = () => {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <h2 className={styles.title}><span>01.</span> About Me</h2>

                <div className={styles.content}>
                    <div className={styles.text}>
                        <p>
                            Hello! I'm Pavan, a Senior Flutter Developer based in India with a passion for building scalable, high-performance mobile and web applications.
                        </p>
                        <p>
                            With over 6 years of experience in the software industry, I specialize in cross-platform development using Flutter and Dart. My journey involves working with startups and enterprise-level companies like OpenTeQ Technologies and Anxion Webtech, delivering robust solutions that impact real users.
                        </p>
                        <p>
                            I take pride in writing clean, maintainable code and have deep expertise in architecture patterns (Clean Architecture, MVVM), state management (BLoC, Provider), and real-time systems.
                        </p>

                        <ul className={styles.highlights}>
                            <li>6+ Years Experience</li>
                            <li>Flutter & Dart Expert</li>
                            <li>Clean Architecture</li>
                            <li>Cross-platform Dev</li>
                            <li>Team Leadership</li>
                            <li>Agile/Scrum</li>
                        </ul>
                    </div>

                    <div className={styles.imageWrapper}>
                        <img
                            src={profileImg}
                            alt="Pavan Kalyan"
                            className={styles.profileImage}
                        />

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
