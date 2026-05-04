"use client";

import { testimonials } from "@/data/constants";
import Card from "@/components/ui/Card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./Reviews.module.css";

export default function Reviews() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={styles.header}
                >
                    <h2 className={styles.title}>
                        <span className={styles.textGradient}>Client Testimonials</span>
                    </h2>
                    <p className={styles.subtitle}>
                        What clients say about working with me
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card hover>
                                <div className={styles.rating}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={20}
                                            fill={i < testimonial.rating ? "#fbbf24" : "none"}
                                            color={i < testimonial.rating ? "#fbbf24" : "var(--border)"}
                                        />
                                    ))}
                                </div>

                                <blockquote className={styles.feedback}>
                                    &ldquo;{testimonial.feedback}&rdquo;
                                </blockquote>

                                <div className={styles.clientInfo}>
                                    <p className={styles.clientName}>{testimonial.name}</p>
                                    <p className={styles.clientRole}>
                                        {testimonial.role} at {testimonial.company}
                                    </p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    );
}
