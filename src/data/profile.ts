export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: "Neil Warraich",
  title: "Full-Stack Software Developer",
  location: "Ford Motor Company",
  summary:
    "I'm a full-stack software developer at Ford. I build enterprise apps, data pipelines, and APIs in Java, Python, and TypeScript, and I like turning slow, manual workflows into dependable systems. Lately I've been exploring agentic AI development.",
  linkedin: "https://www.linkedin.com/in/neil-warraich",
  github: "https://github.com/neilw26",
  x: "https://x.com/NeilW26_",
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Java", "Python", "SQL", "TypeScript", "JavaScript"],
  },
  {
    label: "Frameworks",
    items: ["Spring Boot", "Angular", "React", "JSF", "JavaFX", "Bootstrap"],
  },
  {
    label: "Data & Cloud",
    items: [
      "Google Cloud Platform",
      "BigQuery",
      "Terraform",
      "Teradata",
      "S4-HANA",
      "Microsoft SQL Server",
      "Firebase",
    ],
  },
  {
    label: "Tools",
    items: [
      "GitHub Copilot",
      "OpenCode",
      "Podman",
      "Docker",
      "Microsoft Graph API",
      "Node.js",
      "Jira",
    ],
  },
];
