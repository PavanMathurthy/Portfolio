import styles from './Skills.module.css';
import { FaCode, FaMobileAlt, FaServer, FaLayerGroup, FaBolt } from 'react-icons/fa';

const skillsData = [
    {
        category: "Core",
        icon: <FaMobileAlt />,
        items: ["Flutter", "Dart", "Android", "iOS", "Web"]
    },
    {
        category: "State Management",
        icon: <FaLayerGroup />,
        items: ["BLoC", "Provider", "Riverpod", "GetX"]
    },
    {
        category: "Backend & APIs",
        icon: <FaServer />,
        items: ["REST APIs", "Firebase", "Supabase", "Node.js", "MongoDB"]
    },
    {
        category: "Real-Time & Integrations",
        icon: <FaBolt />,
        items: ["WebSockets", "Agora SDK", "Google Maps", "Payment Gateways", "Bluetooth"]
    },
    {
        category: "Architecture",
        icon: <FaCode />,
        items: ["Clean Architecture", "MVC", "MVVM", "Modular Architecture"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <h2 className={styles.title}><span>02.</span> Skills</h2>

                <div className={styles.grid}>
                    {skillsData.map((category, index) => (
                        <div key={index} className={styles.categoryCard}>
                            <h3 className={styles.categoryTitle}>
                                {category.icon}
                                {category.category}
                            </h3>
                            <div className={styles.skillList}>
                                {category.items.map((skill, idx) => (
                                    <span key={idx} className={styles.skillTag}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
// 
export default Skills;
