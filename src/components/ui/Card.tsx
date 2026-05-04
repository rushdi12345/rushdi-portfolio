import { HTMLAttributes } from "react";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    hover?: boolean;
    glow?: boolean;
}

export default function Card({
    className,
    children,
    hover = false,
    glow = false,
    ...props
}: CardProps) {
    const classes = [
        styles.card,
        hover && styles.hover,
        glow && styles.glow,
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
}
