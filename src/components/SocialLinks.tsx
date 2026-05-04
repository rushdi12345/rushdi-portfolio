"use client";

import { personalInfo } from "@/data/constants";
import { Linkedin, Github } from "lucide-react";
import styles from "./SocialLinks.module.css";

export default function SocialLinks() {
    return (
        <div className={styles.socialLinks}>
            <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="LinkedIn"
            >
                <Linkedin size={20} />
            </a>

            <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="GitHub"
            >
                <Github size={20} />
            </a>
        </div>
    );
}
