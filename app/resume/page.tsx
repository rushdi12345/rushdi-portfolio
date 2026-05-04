"use client";

import { resumePdfPath } from "@/data/constants";
import Button from "@/components/ui/Button";
import { Download, FileText } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./page.module.css";

export default function ResumePage() {
    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = resumePdfPath;
        link.download = "resume.pdf";
        link.click();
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
                            <FileText size={24} />
                            <span>Professional Background</span>
                        </div>
                        <h1 className={styles.title}>
                            <span className={styles.textGradient}>Resume</span>
                        </h1>
                        <p className={styles.subtitle}>
                            View or download my professional resume to learn about my experience, education, and qualifications.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={styles.pdfContainer}
                    >
                        <div className={styles.pdfWrapper}>
                            <iframe
                                src={`${resumePdfPath}#view=FitH`}
                                className={styles.pdfFrame}
                                title="Resume PDF Preview"
                            >
                                <div className={styles.fallback}>
                                    <FileText className={styles.fallbackIcon} />
                                    <p className={styles.fallbackText}>
                                        Your browser doesn&apos;t support PDF preview.
                                    </p>
                                    <Button onClick={handleDownload} size="lg">
                                        <Download size={20} />
                                        Download Resume
                                    </Button>
                                </div>
                            </iframe>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className={styles.floatingButton}
                            >
                                <Button onClick={handleDownload} size="lg">
                                    <Download size={20} />
                                    Download PDF
                                </Button>
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className={styles.altDownload}
                        >
                            <p className={styles.altText}>Prefer a direct download?</p>
                            <Button onClick={handleDownload} variant="outline" size="lg">
                                <Download size={20} />
                                Download Resume
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.ctaCard}>
                            <h2 className={styles.ctaTitle}>
                                <span className={styles.textGradient}>Let&apos;s Work Together</span>
                            </h2>
                            <p className={styles.ctaText}>
                                Interested in collaborating? Feel free to reach out to discuss your project needs and how I can help bring your ideas to life.
                            </p>
                            <div className={styles.ctaButtons}>
                                <Link href="/#contact" className={styles.ctaLink}>
                                    <Button variant="primary" size="lg">Get in Touch</Button>
                                </Link>
                                <Link href="/projects" className={styles.ctaLink}>
                                    <Button variant="outline" size="lg">View Projects</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
