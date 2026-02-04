import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section id="home" className={styles.hero}>
            <span className={styles.intro}>Hi, My name is</span>
            <h1 className={styles.name}>Pavan Kalyan Matturty.</h1>
            <h2 className={styles.role}>I build <span>scalable Flutter apps.</span></h2>
            <p className={styles.description}>
                Senior Flutter Developer with 6+ years of experience building high-performance Android, iOS, and Web applications using Flutter and Dart. Specialized in clean architecture, state management, and real-time systems.
            </p>
            <div className={styles.btnGroup}>
                <a href="#projects" className={styles.primaryBtn}>Check out my work</a>
                <a href="#contact" className={styles.secondaryBtn}>Contact Me</a>
            </div>
        </section>
    );
};

export default Hero;
