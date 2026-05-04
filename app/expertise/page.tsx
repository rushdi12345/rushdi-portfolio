"use client";

import { skills } from "@/data/constants";
import Card from "@/components/ui/Card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Code2 } from "lucide-react";
import styles from "./page.module.css";

export default function ExpertisePage() {
    const [animateSkills, setAnimateSkills] = useState(false);

    useEffect(() => {
        setAnimateSkills(true);
    }, []);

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
                            <Code2 size={24} />
                            <span>Skills & Technologies</span>
                        </div>
                        <h1 className={styles.title}>
                            <span className={styles.textGradient}>Technical Expertise</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Comprehensive skill set with hands-on experience in modern web development technologies,
                            frameworks, and best practices.
                        </p>
                    </motion.div>

                    <div className={styles.grid}>
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                            >
                                <Card hover>
                                    <div className={styles.skillCard}>
                                        <div className={styles.skillHeader}>
                                            <h3 className={styles.skillName}>{skill.name}</h3>
                                            <span className={styles.category}>{skill.category}</span>
                                        </div>

                                        <div className={styles.progressSection}>
                                            <div className={styles.progressHeader}>
                                                <span className={styles.progressLabel}>Proficiency</span>
                                                <span className={styles.progressValue}>{skill.level}%</span>
                                            </div>

                                            <div className={styles.progressBar}>
                                                <div
                                                    className={styles.progressFill}
                                                    style={{
                                                        width: animateSkills ? `${skill.level}%` : '0%'
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.infoSection}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Card className={styles.infoCard}>
                            <h2 className={styles.infoTitle}>
                                <span className={styles.textGradient}>Continuous Learning</span>
                            </h2>
                            <p className={styles.infoText}>
                                I&apos;m passionate about staying updated with the latest trends and technologies
                                in web development. Always eager to learn new tools and frameworks that can
                                improve development efficiency and create better user experiences.
                            </p>
                        </Card>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
