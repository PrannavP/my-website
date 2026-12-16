import { ArrowUpRight } from "lucide-react";
import Section from "./Section";

interface Project {
  name: string;
  description: string;
  stack: string[];
  tag?: string;
  link?: string;
  links?: { label: string; url: string }[];
}

const projects: Project[] = [
  {
    name: "NepalHRMS",
    tag: "In development",
    description:
      "A platform for organizations to manage their workforce, payroll, attendance, and compliance across Nepal.",
    stack: ["React", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    name: "PaymentService",
    description: "NestJS payment microservice with Khalti integration, RabbitMQ messaging, and PostgreSQL.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "RabbitMQ"],
    link: "https://github.com/prannavP/PaymentService",
  },
  {
    name: "DailyEmailSender",
    description: "Self-hosted daily email service for learning new words, idioms, and quotes.",
    stack: ["Python"],
    link: "https://github.com/PrannavP/DailyEmailSender-IdiomsQuotesWords",
  },
  {
    name: "ReactNestJSAdminPortalTemplate",
    description:
      "Reusable full-stack admin portal template with React, NestJS, and a SQL database migration pipeline.",
    stack: ["React", "NestJS", "PostgreSQL"],
    link: "https://github.com/PrannavP/ReactNestJSAdminPortalTemplate",
  },
  // {
  //   name: "BookMyTicket",
  //   description: "Full-stack web app for browsing events and booking tickets.",
  //   stack: ["React", "Node.js", "PostgreSQL"],
  //   links: [
  //     { label: "Frontend", url: "https://github.com/PrannavP/BookMyTicket-Frontend" },
  //     { label: "Backend", url: "https://github.com/PrannavP/BookMyTicket-Backend" },
  //   ],
  // },
  {
    name: "BhokMandu",
    description: "Food ordering and local restaurant discovery platform.",
    stack: ["C#", "Razor Pages", "MySQL"],
    link: "https://github.com/PrannavP/BhokMandu",
  },
  {
    name: "Service Center Management System",
    description: "Multi-service platform for managing service requests, repairs, inventory, and OCR document scanning.",
    stack: ["React", "Node.js", "AWS Textract", "PostgreSQL"],
    links: [
      { label: "Frontend", url: "https://github.com/PrannavP/ServiceCenterSystemFrontend" },
      { label: "Backend", url: "https://github.com/PrannavP/ServiceCenterSystemBackend" },
      { label: "Mobile", url: "https://github.com/PrannavP/Service-Center-App" },
      { label: "OCR", url: "https://github.com/PrannavP/servicecenter-ocr" },
    ],
  },
  {
    name: "HR Analytics System",
    description: "Multi-portal HR management, employee app, and workforce analytics platform.",
    stack: ["React", "Node.js", "Flutter", "Python", "Pandas"],
    links: [
      { label: "HR Portal", url: "https://github.com/PrannavP/hrm-system-hr-frontend" },
      { label: "Employee Portal", url: "https://github.com/PrannavP/hrm-system-employee-frontend" },
      { label: "Backend", url: "https://github.com/PrannavP/hrm-system-backend" },
      { label: "Mobile", url: "https://github.com/PrannavP/HR-Employee-App" },
      { label: "ML", url: "https://github.com/PrannavP/HR-Analytics-Machine-Learning" },
    ],
  },
  // {
  //   name: "File Sharing Web App",
  //   description: "Web application for uploading and sharing files via links.",
  //   stack: ["React", "Node.js", "MySQL"],
  //   link: "https://github.com/PrannavP/File-Sharing-Webapp",
  // },
];

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-neutral-200/80 border-y border-neutral-200/80 dark:divide-neutral-800/80 dark:border-neutral-800/80">
        {projects.map(({ name, description, link, links, tag, stack }) => {
          const content = (
            <>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-[15px] font-medium text-neutral-800 group-hover:text-neutral-950 dark:text-neutral-200 dark:group-hover:text-white transition-colors">
                    {name}
                  </span>
                  {tag && (
                    <span className="font-mono text-[11px] text-neutral-500 bg-neutral-100 border border-neutral-200/80 dark:text-neutral-400 dark:bg-neutral-900 dark:border-neutral-800 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  )}
                </div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5 block">
                  {description}
                </span>
                {links && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {links.map((repo) => (
                      <a
                        key={repo.label}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white transition-colors"
                      >
                        <span>{repo.label}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                )}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-neutral-600 bg-neutral-100/80 border border-neutral-200/80 dark:text-neutral-400 dark:bg-neutral-900/80 dark:border-neutral-800/90 px-2.5 py-0.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {link && (
                <ArrowUpRight
                  size={16}
                  className="text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0 mt-1"
                />
              )}
            </>
          );

          if (!link) {
            return (
              <div key={name} className="py-4 -mx-2 px-2 flex items-start justify-between gap-4">
                {content}
              </div>
            );
          }

          return (
            <a
              key={name}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 -mx-2 px-2 rounded-md flex items-start justify-between gap-4 group hover:bg-neutral-100/70 dark:hover:bg-neutral-900/70 transition-colors duration-150"
            >
              {content}
            </a>
          );
        })}
      </div>
    </Section>
  );
}
