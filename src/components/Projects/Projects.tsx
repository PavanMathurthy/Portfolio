import { useState } from 'react';
import styles from './Projects.module.css';
import { FaFolder, FaGooglePlay, FaAppStore, FaTimes } from 'react-icons/fa';

interface Project {
    title: string;
    description: string;
    stack: string[];
    playStore?: string;
    appStore?: string;
}

const projects: Project[] = [
    {
        title: "EkPage – Social Media App",
        description: "A feature-rich social media platform with real-time chat using WebSockets, voice & video calls via Agora SDK, and seamless payments through Razorpay. Includes AR filters and In-App Purchases.",
        stack: ["Flutter", "WebSockets", "Agora SDK", "Razorpay", "BLoC"],
        playStore: "https://play.google.com/store/apps/details?id=com.ekpage&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/ek-page/id6751228775"
    },
    {
        title: "Funzippy – Event Management App",
        description:
            "Funzippy is an all-in-one event management app built with Flutter, offering easy event creation, live streaming, scanner-based check-ins, and on-site ticket printing with Sunmi and Seznik printers for seamless event operations.",
        stack: ["Flutter", "Live Streaming", "Scanner Integration", "Sunmi Printer", "Seznik Printer"],
        playStore: "https://play.google.com/store/apps/details?id=com.application.fun_zippy&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/funzippy/id6479973072"
    },
    {
        title: "Kavach – Security & Operations",
        description: "An Android application designed for security operations featuring Kiosk Mode, deep linking, and real-time alerts via Firebase Cloud Messaging.",
        stack: ["Flutter", "Android Native", "Firebase", "Realtime DB"],
        playStore: "https://play.google.com/store/apps/details?id=com.kavach.employee&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/kavach-user/id6473718330"
    },
    {
        title: "QuickVitals",
        description: "Health monitoring application integrating Binah.AI for vital extraction using camera feeds.",
        stack: ["Flutter", "Binah.AI", "HealthKit"],
        playStore: "https://play.google.com/store/apps/details?id=com.quick.vitals&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/quickvitals/id6467857212"
    },
    {
        title: "Rubia",
        description: "Driver booking and tracking application with real-time location updates and map integration.",
        stack: ["Flutter", "Google Maps", "Location Services"],
        playStore: "https://play.google.com/store/apps/details?id=com.rubia.user&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/rubia/id6459829353"
    },
    {
        title: "Alladin Ice",
        description: "Multi-module delivery application system for efficient order management and tracking.",
        stack: ["Flutter", "Microservices", "Provider"],
        playStore: "https://play.google.com/store/apps/details?id=com.alladin.ice&hl=en_IN",
        appStore: "https://apps.apple.com/in/app/alladin-ice/id1661100869"
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const openModal = (project: Project) => {
        setSelectedProject(project);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    };

    const closeModal = () => {
        setSelectedProject(null);
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    return (
        <section id="projects" className={styles.projects}>
            <div className={styles.container}>
                <h2 className={styles.title}><span>04.</span> Projects</h2>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} className={styles.projectCard} onClick={() => openModal(project)}>
                            <div className={styles.cardHeader}>
                                <FaFolder className={styles.folderIcon} />
                            </div>

                            <div className={styles.cardBody}>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.projectDesc}>{project.description}</p>
                            </div>

                            <div className={styles.techStack}>
                                {project.stack.map((tech, idx) => (
                                    <span key={idx} className={styles.techTag}>{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedProject && (
                <div className={styles.modalOverlay} onClick={closeModal}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button className={styles.closeBtn} onClick={closeModal}>
                            <FaTimes />
                        </button>

                        <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                        <p className={styles.modalDesc}>{selectedProject.description}</p>

                        <div className={styles.storeButtons}>
                            {selectedProject.playStore && (
                                <a href={selectedProject.playStore} target="_blank" rel="noopener noreferrer" className={`${styles.storeBtn} ${styles.playStore}`}>
                                    <FaGooglePlay /> Google Play
                                </a>
                            )}
                            {selectedProject.appStore && (
                                <a href={selectedProject.appStore} target="_blank" rel="noopener noreferrer" className={`${styles.storeBtn} ${styles.appStore}`}>
                                    <FaAppStore size={22} /> App Store
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
