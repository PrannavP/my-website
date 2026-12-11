import { ArrowUpRight } from "lucide-react";
import Section from "./Section";

const projects = [
  {
    name: "NepalHRMS",
    tag: "In development",
    description:
      "A platform for organizations to manage their workforce, payroll, attendance, and compliance across Nepal.",
  },
  {
    name: "PaymentService",
    description: "NestJS payment microservice with Khalti integration, RabbitMQ messaging, and PostgreSQL.",
    link: "https://github.com/prannavP/PaymentService",
  },
  {
    name: "DailyEmailSender",
    description: "Self-hosted daily email service for learning new words, idioms, and quotes.",
    link: "https://github.com/PrannavP/DailyEmailSender-IdiomsQuotesWords",
  },
  {
    name: "BookMyTicket",
    description: "Frontend web app for browsing events and booking tickets.",
    link: "https://github.com/PrannavP/BookMyTicket-Frontend",
  },
  {
    name: "BhokMandu",
    description: "Food ordering and local restaurant discovery platform.",
    link: "https://github.com/PrannavP/BhokMandu",
  },
  {
    name: "Service Center Management System",
    description: "Web application for managing service requests, repairs, and inventory.",
    link: "https://github.com/PrannavP/SCMS",
  },
  {
    name: "HR Analytics System",
    description: "Frontend dashboard for workforce metrics and HR management.",
    link: "https://github.com/PrannavP/hrm-system-hr-frontend",
  },
  {
    name: "File Sharing Web App",
    description: "Web application for uploading and sharing files via links.",
    link: "https://github.com/PrannavP/File-Sharing-Webapp",
  },
];

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-neutral-200/80 border-y border-neutral-200/80 dark:divide-neutral-800/80 dark:border-neutral-800/80">
        {projects.map(({ name, description, link, tag }) => {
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
