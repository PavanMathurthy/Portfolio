import styles from './TechStack.module.css';
import {
    SiFlutter,
    SiDart,
    SiAndroid,
    SiApple,
    SiFirebase,
    SiSocketdotio,
    SiGooglemaps,
    SiRazorpay,
    SiGit,
    SiStripe
} from 'react-icons/si';
import { FaServer, FaLayerGroup, FaBolt, FaVideo, FaBarcode, FaPrint } from 'react-icons/fa';
import { FaApple } from 'react-icons/fa6';

const techData = [
    { name: "Flutter", icon: <SiFlutter /> },
    { name: "Dart", icon: <SiDart /> },
    { name: "Android", icon: <SiAndroid /> },
    { name: "iOS", icon: <SiApple /> },
    { name: "Firebase", icon: <SiFirebase /> },
    { name: "REST APIs", icon: <FaServer /> },
    { name: "WebSockets", icon: <SiSocketdotio /> },
    { name: "BLoC", icon: <FaLayerGroup /> }, // Using LayerGroup as visual proxy for BLoC pattern
    { name: "Provider", icon: <FaBolt /> },   // Bolt for state/power
    { name: "Maps", icon: <SiGooglemaps /> },
    { name: "Stripe", icon: <SiStripe /> },
    { name: "Razorpay", icon: <SiRazorpay /> },
    { name: "Apple In-App Purchases", icon: <FaApple /> },
    { name: "Agora SDK", icon: <FaVideo /> },
    { name: "Live Stream", icon: <FaVideo /> },
    { name: "Scanner", icon: <FaBarcode /> },
    { name: "Printers", icon: <FaPrint /> }, // Sunmi & Seznik
    { name: "Git", icon: <SiGit /> },
];

const TechStack = () => {
    return (
        <section className={styles.techStack}>
            <h2 className={styles.title}>Tech Stack</h2>
            <p className={styles.subtitle}>
                Technologies I work with to build scalable mobile and web applications
            </p>

            <div className={styles.logoGrid}>
                {techData.map((tech, index) => (
                    <div key={index} className={styles.logoItem} tabIndex={0}>
                        <span className={styles.logoIcon}>{tech.icon}</span>
                        <span className={styles.logoName}>{tech.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TechStack;
