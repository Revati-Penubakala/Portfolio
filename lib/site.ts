/**
 * Single source of truth for portfolio content.
 * Change this file to rebrand for another person.
 */

export interface Person {
  name: string;
  headline: string;
  description: string;
  location: string;
  email: string;
  tagline: string;
  summaryWithMetrics: string;
}

export interface Links {
  github?: string;
  linkedin?: string;
  resume?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  impact: string[];
  technologies: string[];
  whoBenefited: string;
  image: ProjectImage;
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface ExperienceCard {
  title: string;
  years: string;
  focus: string;
}

export interface EducationCard {
  degree: string;
  field: string;
  school: string;
  location: string;
}

export interface SkillGroup {
  title: string;
  skills: { name: string; level: string }[];
}

export const person: Person = {
  name: "Revati",
  headline: "Software Development Engineer",
  tagline: "Backend Systems • AI Platforms • Distributed Architecture",
  description:
    "Software engineer focused on backend systems, AI/ML platforms, and cloud-native applications. Experienced in building scalable services, RAG-based AI solutions, and infrastructure tooling.",
  location: "Austin, TX (Open to relocation)",
  email: "revatipunch@gmail.com",
  summaryWithMetrics:
    "Software Development Engineer at Amazon building AI-powered security and infrastructure tools. Reduced API cold starts by 40% with Lambda optimization, integrated RAG-based AI chat with document feedback, and built automated AWS infrastructure drift detection. Previously reduced fraud cases by 50% at JPMorgan and cut live agent call volume by 25–30% with conversational AI at Vanguard.",
};

export const links: Links = {
  github: "https://github.com/Revati-Penubakala",
};

export const experienceCard: ExperienceCard = {
  title: "Experience",
  years: "2+ years",
  focus: "Backend, AI/ML, Cloud, Microservices",
};

export const educationCard: EducationCard = {
  degree: "M.S.",
  field: "Computer Information Systems",
  school: "University of Central Missouri",
  location: "Lees Summit, Missouri",
};

export const aboutBio =
  "I build scalable backend systems, AI-powered tools, and cloud-native applications. My work spans microservices, RAG and conversational AI, AWS infrastructure, and full-stack development. I focus on performance, reliability, and clear architecture.";

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Development",
    skills: [
      { name: "Java, Spring Boot, Hibernate", level: "Experienced" },
      { name: "Python", level: "Experienced" },
      { name: "RESTful APIs, Microservices", level: "Experienced" },
      { name: "Apache Kafka", level: "Experienced" },
      { name: "PostgreSQL, MySQL, DynamoDB", level: "Experienced" },
    ],
  },
  {
    title: "AI / Distributed Systems",
    skills: [
      { name: "RAG, LLMs, AWS Bedrock", level: "Experienced" },
      { name: "Conversational AI, Kore.ai, IVR", level: "Experienced" },
      { name: "NLP, NLP-driven workflows", level: "Intermediate" },
      { name: "SageMaker, document processing", level: "Intermediate" },
    ],
  },
  {
    title: "Cloud / DevOps",
    skills: [
      { name: "AWS (Lambda, S3, EC2, SQS, Athena)", level: "Experienced" },
      { name: "CDK, Infrastructure as Code", level: "Experienced" },
      { name: "Docker, Kubernetes", level: "Intermediate" },
      { name: "Jenkins, Git, Maven", level: "Experienced" },
    ],
  },
  {
    title: "Front-end & Full-stack",
    skills: [
      { name: "React, TypeScript, JavaScript", level: "Experienced" },
      { name: "HTML, CSS", level: "Experienced" },
      { name: "Angular", level: "Intermediate" },
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "healthsec-assist",
    title: "HealthSec Assist",
    summary:
      "Healthcare security analysis tool with real-time chat and generative AI to analyze security vulnerabilities in code and documents.",
    problem:
      "Security teams needed a fast way to assess vulnerabilities in healthcare-related code and documents.",
    impact: [
      "React/Meridian frontend with real-time chat interface",
      "Python-based generative AI using AWS Bedrock and RAG",
      "80%+ test coverage; automated RAG knowledge base management",
      "SageMaker endpoints for document processing; conversation history and feedback collection",
    ],
    technologies: ["React", "TypeScript", "AWS Bedrock", "RAG", "SageMaker", "Python"],
    whoBenefited: "Healthcare security and engineering teams at Amazon.",
    image: { src: "/images/projects/healthsec-assist.png", alt: "HealthSec Assist — healthcare security AI" },
  },
  {
    slug: "shepherd-api-lambda",
    title: "Shepherd API & Lambda Optimization",
    summary:
      "Optimized serverless API with hot-start Lambda and kill-switch for graceful degradation; canned data subscription workflows.",
    problem:
      "API cold starts impacted latency and there was no controlled way to degrade service during incidents.",
    impact: [
      "40% reduction in cold starts via hot-start Lambda optimization",
      "Kill-switch for graceful service degradation",
      "New Lambda for canned data subscription/unsubscription",
      "100% test coverage for API and subscription workflows; 30% fewer production incidents",
    ],
    technologies: ["AWS Lambda", "CDK", "CloudWatch", "TypeScript"],
    whoBenefited: "Internal platform consumers and on-call engineers.",
    image: { src: "/images/projects/shepherd-lambda.png", alt: "Shepherd API & Lambda optimization at Amazon" },
  },
  {
    slug: "resourcelens-drift-presets",
    title: "ResourceLens — Drift Detection & View Presets",
    summary:
      "Automated AWS infrastructure drift detection and view preset selector for diagram workflows, reducing manual resource selection from 150+ types to curated views.",
    problem:
      "Tracking configuration changes across cloud resources was manual; diagram creation required selecting from many resource types.",
    impact: [
      "Real-time drift detection comparing AWS Config snapshots with Neptune graph data",
      "View preset switcher (Builder, Security) for faster diagram creation",
      "Client-side caching and local canvas filtering to cut redundant API calls",
      "Improved visibility into security groups, instances, and policy changes",
    ],
    technologies: ["AWS Config", "Amazon Neptune", "React", "TypeScript", "AWS SDK"],
    whoBenefited: "Cloud engineers and security teams using ResourceLens.",
    image: { src: "/images/projects/resourcelens.png", alt: "ResourceLens — drift detection and view presets" },
  },
  {
    slug: "vanguard-conversational-ai",
    title: "Conversational AI & IVR at Vanguard",
    summary:
      "AI-powered chatbots and IVR automation on Kore.ai XO for financial service requests, with RAG and LLM integration.",
    problem:
      "High live agent call volume and repetitive customer requests for account and identity workflows.",
    impact: [
      "25–30% reduction in live agent call volume; 50K+ self-service interactions",
      "NLP-driven intents, entities, dialogue tasks; RAG for knowledge bases and FAQs",
      "IVR integration with Genesys Cloud for intelligent routing",
      "Custom logic in JavaScript and Python; testing with Cyara",
    ],
    technologies: ["Kore.ai", "NLP", "RAG", "LLMs", "Genesys Cloud", "JavaScript", "Python"],
    whoBenefited: "Vanguard customers and contact center operations.",
    image: { src: "/images/projects/conversational-ai.png", alt: "Conversational AI chatbot" },
  },
  {
    slug: "jp-morgan-fraud-microservices",
    title: "Fraud Detection & Microservices at JPMorgan",
    summary:
      "Microservices redesign with Kafka event streaming and a fraud detection feature that cut fraudulent transactions by 50% in three months.",
    problem:
      "Legacy system had slow response times and limited fraud detection capabilities.",
    impact: [
      "35% improvement in response times via architectural redesign",
      "50% reduction in fraudulent transactions within 3 months",
      "Real-time event streaming with Apache Kafka",
      "40% processing speed improvement with Spring Data JPA and AWS",
    ],
    technologies: ["Spring Boot", "Hibernate", "Kafka", "PostgreSQL", "AWS", "REST"],
    whoBenefited: "JPMorgan internal product and fraud/risk teams.",
    image: { src: "/images/projects/fraud-prevention.png", alt: "Fraud prevention" },
  },
  {
    slug: "student-course-enrolment",
    title: "Student Course Enrolment System",
    summary:
      "Academic registration platform for students to browse and enroll in courses, with professor materials and progress tracking.",
    problem:
      "Universities needed a streamlined way to manage course enrollment and materials.",
    impact: [
      "Seamless course browsing and enrollment",
      "Professor and student data management, course creation, scheduling",
      "Material upload and student progress tracking",
    ],
    technologies: ["Python", "AWS", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    whoBenefited: "Students and professors at University of Central Missouri.",
    image: { src: "/images/projects/student-enrolment.png", alt: "Student course enrolment system" },
  },
  {
    slug: "student-management-system",
    title: "Student Management System",
    summary:
      "Web-based system for administrative tasks and communication among students, teachers, and administrators with real-time updates.",
    problem:
      "Need for centralized, real-time student and course management and collaboration.",
    impact: [
      "Efficient data management and real-time updates",
      "Improved collaboration and workflow across roles",
    ],
    technologies: ["Java", "Spring", "Microservices", "MVC", "MySQL", "HTML", "CSS", "JavaScript"],
    whoBenefited: "Students, teachers, and administrators.",
    image: { src: "/images/projects/student-management.png", alt: "Student management system" },
  },
];

export const certifications: Certification[] = [
  { name: "AWS Certified Developer", issuer: "Amazon Web Services" },
  { name: "Oracle Certified Professional: Java SE 17 Developer", issuer: "Oracle" },
  { name: "MySQL 8.0 Database Developer Oracle Certified Professional", issuer: "Oracle" },
];
