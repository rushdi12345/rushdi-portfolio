"use client";

import { useState } from "react";
import { projects, type ProjectCategory, type Project } from "@/data/constants";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Briefcase, Play, Image as ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import styles from "./page.module.css";

const categories: ProjectCategory[] = ["All", "C++", "Next.js", "iOS", "Full Stack"];

export default function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const filteredProjects =
        activeFilter === "All"
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    const handleOpenDemo = (project: Project) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
    };

    const handleCloseDemo = () => {
        setSelectedProject(null);
    };

    const nextImage = () => {
        if (selectedProject?.screenshots) {
            setCurrentImageIndex((prev) =>
                prev === selectedProject.screenshots!.length - 1 ? 0 : prev + 1
            );
        }
    };

    const prevImage = () => {
        if (selectedProject?.screenshots) {
            setCurrentImageIndex((prev) =>
                prev === 0 ? selectedProject.screenshots!.length - 1 : prev - 1
            );
        }
    };

    return (
        <main className={styles.main}>
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className={styles.header}
                    >
                        <div className={styles.label}>
                            <Briefcase size={24} />
                            <span>Portfolio</span>
                        </div>
                        <h1 className={styles.title}>
                            <span className={styles.textGradient}>Featured Projects</span>
                        </h1>
                        <p className={styles.subtitle}>
                            A curated collection of my recent work showcasing technical expertise and
                            problem-solving capabilities across various domains.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={styles.filters}
                    >
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={activeFilter === category ? "primary" : "secondary"}
                                size="md"
                                onClick={() => setActiveFilter(category)}
                            >
                                {category}
                            </Button>
                        ))}
                    </motion.div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFilter}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className={styles.grid}
                        >
                            {filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <Card hover className={styles.projectCard}>
                                        <div className={styles.cardContent}>
                                            <div className={styles.projectHeader}>
                                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                                {project.featured && (
                                                    <span className={styles.featured}>Featured</span>
                                                )}
                                            </div>

                                            <p className={styles.description}>{project.description}</p>

                                            <div className={styles.techStack}>
                                                {project.techStack.map((tech) => (
                                                    <span key={tech} className={styles.techPill}>
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className={styles.actions}>
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={styles.actionLink}
                                                >
                                                    <Button variant="primary" size="sm">
                                                        <ExternalLink size={16} />
                                                        Live Demo
                                                    </Button>
                                                </a>
                                            )}

                                            {(project.screenshots || project.videoUrl) && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleOpenDemo(project)}
                                                >
                                                    {project.videoUrl ? <Play size={16} /> : <ImageIcon size={16} />}
                                                    View Demo
                                                </Button>
                                            )}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {filteredProjects.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={styles.noResults}
                        >
                            <p className={styles.noResultsText}>
                                No projects found in this category.
                            </p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Media Modal */}
            <Modal isOpen={!!selectedProject} onClose={handleCloseDemo}>
                {selectedProject && (
                    <div className={styles.mediaContainer}>
                        <h3 className={styles.modalTitle}>{selectedProject.title} Demo</h3>

                        {selectedProject.videoUrl ? (
                            <div className={styles.videoWrapper}>
                                <iframe
                                    src={selectedProject.videoUrl.replace("watch?v=", "embed/")}
                                    title={selectedProject.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className={styles.iframe}
                                />
                            </div>
                        ) : selectedProject.screenshots && selectedProject.screenshots.length > 0 ? (
                            <div className={styles.carousel}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={selectedProject.screenshots[currentImageIndex]}
                                        alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                                        width={800}
                                        height={450}
                                        className={styles.screenshot}
                                        key={currentImageIndex} // Force re-render for animation if needed
                                    />
                                </div>

                                {selectedProject.screenshots.length > 1 && (
                                    <>
                                        <button className={styles.navButton} onClick={prevImage} style={{ left: '10px' }}>
                                            <ChevronLeft size={24} />
                                        </button>
                                        <button className={styles.navButton} onClick={nextImage} style={{ right: '10px' }}>
                                            <ChevronRight size={24} />
                                        </button>
                                        <div className={styles.dots}>
                                            {selectedProject.screenshots.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    className={`${styles.dot} ${idx === currentImageIndex ? styles.activeDot : ''}`}
                                                    onClick={() => setCurrentImageIndex(idx)}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className={styles.noMedia}>
                                <p>No media available for this project.</p>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </main>
    );
}
