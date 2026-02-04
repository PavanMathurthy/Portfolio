import styles from './Timeline.module.css';

const Timeline = () => {
    const experiences = [
        {
            company: "OpenTeQ Technologies Pvt Ltd",
            role: "Senior Flutter Developer",
            period: "Apr 2024 – Present",
            achievements: [
                "Leading Flutter development for Android, iOS, and Web",
                "Conducting code reviews and mentoring junior developers",
                "Implementing Clean Architecture and scalable solutions",
                "Driving Agile development processes"
            ]
        },
        {
            company: "Anxion Webtech Pvt Ltd",
            role: "Flutter Developer",
            period: "Mar 2020 – Feb 2024",
            achievements: [
                "Built multiple production-ready Flutter applications",
                "Integrated Firebase, real-time chat, and payment gateways",
                "Implemented Google Maps, push notifications, and video calling",
                "Added Dark mode and localization support to apps"
            ]
        }
    ];

    return (
        <section id="experience" className={styles.timelineSection}>
            <div className={styles.container}>
                <h2 className={styles.title}><span>03.</span> Experience</h2>

                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <div key={index} className={styles.timelineItem}>
                            <div className={styles.dot}></div>
                            <div className={styles.content}>
                                <h3 className={styles.role}>{exp.role}</h3>
                                <span className={styles.company}>@ {exp.company}</span>
                                <span className={styles.period}>{exp.period}</span>
                                <ul className={styles.description}>
                                    {exp.achievements.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
