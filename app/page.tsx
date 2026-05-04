"use client";

import Image from "next/image";
import Link from "next/link";
import { personalInfo, profileImagePath, skills, projects, testimonials, aboutMe } from "@/data/constants";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SocialLinks from "@/components/SocialLinks";
import { Mail, MessageCircle, Award, ArrowRight, Star, Code2, Briefcase, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCall = () => {
    window.open(`tel:${personalInfo.phone}`, '_self');
  };

  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const topSkills = skills.slice(0, 6);

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.heroContent}
            >
              <div className={styles.heroText}>
                <motion.p
                  className={styles.greeting}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  I'm a
                </motion.p>

                <motion.h1
                  className={styles.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                >
                  <span className={styles.textGradient}>{personalInfo.title}</span>
                </motion.h1>

                <motion.p
                  className={styles.subtitle}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {personalInfo.subtitle}
                </motion.p>

                <motion.p
                  className={styles.tagline}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {personalInfo.tagline}
                </motion.p>
              </div>

              <motion.div
                className={styles.buttonGroup}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <button onClick={handleCopyEmail} className={styles.gmailButton}>
                  <Mail size={18} />
                  {copied ? "Email Copied!" : "Copy Email"}
                </button>

                <button onClick={handleCall} className={styles.whatsappButton}>
                  <MessageCircle size={18} />
                  Call Me
                </button>
              </motion.div>

              <motion.div
                className={styles.socialSection}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <p className={styles.socialLabel}>Connect with me:</p>
                <SocialLinks />
              </motion.div>
            </motion.div>

            {/* Right Side - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={styles.profileWrapper}
            >
              <div className={styles.profileContainer}>
                <div className={styles.gradientRing} />

                <div className={styles.profileFrame}>
                  <Image
                    src={profileImagePath}
                    alt={personalInfo.name}
                    width={320}
                    height={320}
                    className={styles.profileImage}
                    priority
                  />
                </div>

                <div className={styles.decorBlob1} />
                <div className={styles.decorBlob2} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionLabel}>
              <FileText size={20} />
              <span>About Me</span>
            </div>
            <h2 className={styles.sectionTitle}>
              <span className={styles.textGradient}>Who I Am</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className={styles.aboutCard}>
              <div className={styles.aboutContent}>
                <h3 className={styles.aboutName}>{aboutMe.name}</h3>
                <p className={styles.aboutBio}>{aboutMe.bio}</p>

                <div className={styles.aboutDetails}>
                  <div className={styles.aboutDetailItem}>
                    <strong>Experience:</strong> {aboutMe.experience}
                  </div>
                  <div className={styles.aboutDetailItem}>
                    <strong>Location:</strong> {aboutMe.location}
                  </div>
                </div>

                {aboutMe.education && aboutMe.education.length > 0 && (
                  <div className={styles.educationSection}>
                    <h4 className={styles.educationTitle}>Education</h4>
                    {aboutMe.education.map((edu, index) => (
                      <div key={index} className={styles.educationItem}>
                        <div className={styles.educationHeader}>
                          <h5 className={styles.degree}>{edu.degree}</h5>
                          <span className={styles.year}>{edu.year}</span>
                        </div>
                        <p className={styles.institution}>{edu.institution}</p>
                        <p className={styles.eduDescription}>{edu.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Expertise Overview */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionLabel}>
              <Code2 size={20} />
              <span>Technical Skills</span>
            </div>
            <h2 className={styles.sectionTitle}>
              <span className={styles.textGradient}>Expertise</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Proficient in modern web technologies and frameworks
            </p>
          </motion.div>

          <div className={styles.grid2}>
            {topSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover>
                  <div className={styles.skillCard}>
                    <h3 className={styles.skillName}>{skill.name}</h3>
                    <div className={`${styles.skillLevel} ${styles.textGradient}`}>{skill.level}%</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={styles.viewAllContainer}
          >
            <Link href="/expertise">
              <Button variant="outline">
                View All Skills
                <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Projects Overview */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionLabel}>
              <Briefcase size={20} />
              <span>Portfolio</span>
            </div>
            <h2 className={styles.sectionTitle}>
              <span className={styles.textGradient}>Featured Projects</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Showcasing recent work and technical capabilities
            </p>
          </motion.div>

          <div className={styles.grid3}>
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover>
                  <div className={styles.projectCard}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectDesc}>
                      {project.description}
                    </p>
                    <div className={styles.techStack}>
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className={styles.techPill}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={styles.viewAllContainer}
          >
            <Link href="/projects">
              <Button variant="outline">
                View All Projects
                <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionHeader}
          >
            <div className={styles.sectionLabel}>
              <Star size={20} fill="currentColor" />
              <span>Testimonials</span>
            </div>
            <h2 className={styles.sectionTitle}>
              <span className={styles.textGradient}>Client Reviews</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              What clients say about working with me
            </p>
          </motion.div>

          <div className={styles.gridReviews}>
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < testimonial.rating ? "#fbbf24" : "none"}
                        color={i < testimonial.rating ? "#fbbf24" : "var(--border)"}
                      />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontStyle: 'italic' }}>
                    &ldquo;{testimonial.feedback}&rdquo;
                  </p>
                  <div>
                    <p style={{ fontWeight: 600 }}>{testimonial.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume CTA */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className={styles.ctaCard}>
              <FileText className={styles.ctaIcon} />
              <h2 className={styles.ctaTitle}>
                <span className={styles.textGradient}>View My Resume</span>
              </h2>
              <p className={styles.ctaText}>
                Download my professional resume to learn more about my experience and qualifications
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/resume">
                  <Button size="lg">
                    View Resume
                    <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <h3 className={`${styles.footerTitle} ${styles.textGradient}`}>Rushdi Ali Ra</h3>
              <p className={styles.footerDesc}>
                Software Engineer building scalable web and mobile applications
              </p>
            </div>

            <div className={styles.footerSection}>
              <h4>Quick Links</h4>
              <div className={styles.footerLinks}>
                <Link href="/expertise" className={styles.footerLink}>Expertise</Link>
                <Link href="/projects" className={styles.footerLink}>Projects</Link>
                <Link href="/resume" className={styles.footerLink}>Resume</Link>
              </div>
            </div>

            <div className={styles.footerSection}>
              <h4>Connect</h4>
              <div className={styles.footerConnect}>
                <SocialLinks />
                {personalInfo.isFiverrTopRated && (
                  <a
                    href={personalInfo.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.fiverrLink}
                  >
                    <Award size={16} />
                    Top Rated on Fiverr
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className={styles.copyright}>
            <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
