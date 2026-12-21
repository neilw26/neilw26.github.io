export interface Project {
  title: string;
  image: string;
  date: string;
  description: string;
  link?: string;
  tags?: string[];
}

export const projects: Project[] = [
  {
    title: "AI-Driven Clinical Question Answering RAG model",
    image: "/project5.png",
    date: "October 2025 - November 2025",
    description:
      "Built a retrieval-augmented generation (RAG) pipeline in python that uses vector databases to embed and retrieve FHIR patient data, enabling an AI model to accurately answer clinical questions by overcoming LLM context limits while supporting structured healthcare analysis.",
    tags: ["Python", "RAG", "Vector DB", "FHIR", "AI"],
  },
  {
    title: "Savor Recipe Recommender with RAG",
    image: "/project4.png",
    date: "October 2024 - December 2024",
    description:
      "Built a retrieval-augmented generation (RAG) pipeline and web application to recommend recipes based on ingredients available to users to save money, time, and effort.",
    tags: ["Python", "RAG", "Web App"],
  },
  {
    title: "FHIR Compliant Bed Tracking System",
    image: "/project3.png",
    date: "October 2025 - December 2025",
    description:
      "FHIR compliant bed tracking web application with mobile friendly UI for immediate use by healthcare facilities.",
    tags: ["React", "Node.js", "Firebase", "FHIR"],
  },
  {
    title: "Atomic Object Custom Visualization Dashboard",
    image: "/project1.png",
    date: "September 2022 - December 2022",
    description:
      "Full Stack Development to create a custom visualization dashboard that is used in every atomic object office. The dashboard uses React, Bootstrap, Javascript, and Firebase.",
    tags: ["React", "Bootstrap", "JavaScript", "Firebase"],
  },
  {
    title: "Job Offer Comparison Compare Android App",
    image: "/project2.png",
    date: "May 2024 - August 2024",
    description:
      "An Android App that allows users to compare job offers based on various factors such as salary, location, benefits, and more.",
    tags: ["Kotlin", "Android Studio"],
  },
];
