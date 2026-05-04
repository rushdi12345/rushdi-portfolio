// Centralized data for the portfolio
// Updated for Rushdi Ali Ra

export const personalInfo = {
    name: "Rushdi Ali Ra",
    title: "Software Engineer",
    subtitle: "Full Stack & iOS Developer",
    tagline: "Building scalable applications with modern technologies across web and mobile platforms",
    email: "lirushdi3@gmail.com",
    phone: "+1 (313) 782-5820",
    whatsapp: "+13137825820", // Include country code
    fiverr: "",
    isFiverrTopRated: false,
    social: {
        linkedin: "https://linkedin.com/in/rushdi-ali-ra",
        github: "https://github.com/rushdi-ali-ra",
    },
};

export const aboutMe = {
    name: "Rushdi Ali Ra",
    bio: "I'm a passionate Software Engineer with a strong foundation in full-stack web development, iOS app development, and AI-powered applications. With experience at Ford Motor Company and the Apple Developer Academy, I specialize in building real-time streaming architectures, augmented reality experiences, and intelligent chatbot solutions using modern frameworks and tools.",
    education: [
        {
            degree: "Bachelor of Science: Computer Science",
            institution: "University of Michigan-Dearborn",
            year: "04/2026",
            description: "Focused on software engineering, data structures, OOP, and software testing."
        },
        {
            degree: "Associate's Degree: Computer Science",
            institution: "Henry Ford College",
            year: "12/2022",
            description: "Foundation in computer science, programming, and problem-solving."
        },
    ],
    experience: "1+ years of professional experience in vehicle testing engineering and iOS development",
    location: "Dearborn, MI 48126",
};

export const skills = [
    { name: "C++", level: 90, category: "Expert" },
    { name: "Java", level: 88, category: "Advanced" },
    { name: "Swift", level: 92, category: "Expert" },
    { name: "JavaScript", level: 88, category: "Advanced" },
    { name: "Python", level: 85, category: "Advanced" },
    { name: "React.js", level: 87, category: "Advanced" },
    { name: "Next.js", level: 90, category: "Expert" },
    { name: "SwiftUI", level: 92, category: "Expert" },
    { name: "Node.js", level: 85, category: "Advanced" },
    { name: "Firebase", level: 88, category: "Advanced" },
    { name: "Firestore", level: 86, category: "Advanced" },
    { name: "Google Gemini AI API", level: 83, category: "Advanced" },
    { name: "Firebase Auth", level: 87, category: "Advanced" },
    { name: "CoreML", level: 85, category: "Advanced" },
    { name: "ARKit", level: 84, category: "Advanced" },
    { name: "React Context", level: 86, category: "Advanced" },
    { name: "Web Speech API", level: 82, category: "Advanced" },
    { name: "FastAPI", level: 84, category: "Advanced" },
    { name: "AWS Bedrock", level: 80, category: "Intermediate" },
    { name: "Responsive Design", level: 90, category: "Expert" },
    { name: "OOP", level: 92, category: "Expert" },
    { name: "Data Structures", level: 90, category: "Expert" },
    { name: "Software Testing", level: 88, category: "Advanced" },
    { name: "MUI (Material-UI)", level: 85, category: "Advanced" },
];

export type ProjectCategory = "C++" | "Next.js" | "iOS" | "Full Stack" | "All";

export interface Project {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
    codeUrl?: string; // Kept for reference, but will not be shown in UI
    videoUrl?: string; // YouTube/Vimeo link or local path
    screenshots?: string[]; // Array of image paths
    category: ProjectCategory;
    featured?: boolean;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "PC Part Picker",
        description:
            "A menu-driven program allowing users to customize computer builds by selecting components like CPU, RAM, and storage. Features part compatibility checks, budget constraint alerts, and pre-built recommendations.",
        techStack: ["C++"],
        category: "C++",
        featured: true,
    },
    {
        id: 2,
        title: "Unified Chat",
        description:
            "Real-time streaming chat application with TextDecoder & ReadableStream for low-latency, token-by-token AI responses. Built with Claude-style Artifacts system and voice-to-text via Web Speech API, fully integrated with React Context.",
        techStack: ["Next.js", "Firebase", "Gemini AI", "React Context", "Web Speech API"],
        category: "Next.js",
        featured: true,
    },
    {
        id: 3,
        title: "SwiftVision",
        description:
            "An iOS application utilizing CoreML for real-time object recognition and classification. Features immersive ARKit augmented reality overlays for enhanced user interaction with physical surroundings, adhering to Apple's Human Interface Guidelines.",
        techStack: ["SwiftUI", "CoreML", "ARKit"],
        category: "iOS",
        featured: true,
    },
    {
        id: 4,
        title: "Sargon Partners AI Chatbot",
        description:
            "Senior Design Project — An NL-to-SQL chatbot using AWS Bedrock (Claude 3) with SQL guardrails and multi-tenant isolation. Features real-time SSE streaming, AI-powered validation layer, and Autho JWT authentication with RBAC and JWKS-based token verification.",
        techStack: ["FastAPI", "React", "AWS Bedrock", "Autho"],
        category: "Full Stack",
        featured: true,
    },
    {
        id: 5,
        title: "Vehicle Diagnostics Dashboard",
        description:
            "A real-time vehicle telemetry monitoring dashboard built during the Ford Motor Company internship. Features live sensor data visualization, automated test report generation, defect tracking workflows, and compatibility validation across vehicle modules — streamlining QA processes for the testing team.",
        techStack: ["Next.js", "React", "Node.js", "Python", "REST APIs"],
        category: "Next.js",
        featured: true,
    },
    {
        id: 6,
        title: "StudyFlow",
        description:
            "An iOS study productivity app developed at the Apple Developer Academy. Features intelligent study session timers with Pomodoro technique, flashcard creation with spaced repetition algorithms, progress analytics, and iCloud sync — all built with SwiftUI following Apple's Human Interface Guidelines.",
        techStack: ["SwiftUI", "Firebase", "CloudKit", "Swift"],
        category: "iOS",
    },
];

export interface Testimonial {
    id: number;
    name: string;
    company: string;
    role: string;
    feedback: string;
    rating: number; // 1-5
    avatar?: string;
}

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Ford Motor Company",
        company: "Ford Motor Company",
        role: "Vehicle Testing Engineer",
        feedback:
            "Rushdi demonstrated strong analytical and problem-solving skills during his time as a Vehicle Testing Engineer, contributing to quality assurance processes with precision and dedication.",
        rating: 5,
    },
    {
        id: 2,
        name: "Apple Developer Academy",
        company: "Apple Developer Academy",
        role: "iOS Developer Student",
        feedback:
            "An exceptional learner who quickly grasped SwiftUI, CoreML, and ARKit, building polished iOS applications that adhere to Apple's Human Interface Guidelines.",
        rating: 5,
    },
    {
        id: 3,
        name: "Sargon Partners",
        company: "Sargon Partners",
        role: "Senior Design Project",
        feedback:
            "Delivered a robust NL-to-SQL chatbot with enterprise-grade security, real-time streaming, and AI-powered validation — exceeding project requirements.",
        rating: 5,
    },
];

export const resumePdfPath = "/Resume.pdf";
export const profileImagePath = "/profile1.jpg";
