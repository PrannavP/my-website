import Section from "./Section";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Aegis Software Pvt. Ltd.",
    period: "May 2025 — Present",
    description:
      "Joined as an intern and later promoted to trainee. Initially worked on an OTA (Online Travel Agency) platform, contributing to the Admin Portal using Next.js, .NET, and PostgreSQL. Currently working on the company’s core legacy HMS ERP (Hotel Management System – Enterprise Resource Planning), focusing on maintaining and enhancing ERP modules, implementing new features, optimizing backend logic and APIs, managing schemas, and improving UI performance and scalability.",
  },
  {
    role: "Web Developer Intern",
    company: "E-Prabidhi Pvt. Ltd.",
    period: "Jun — Jul 2023",
    description:
      "Learning and applying full-stack development fundamentals, focusing on PHP and database management. Building and integrating backend APIs with frontend interfaces to create dynamic, data-driven web applications while improving understanding of server-client communication and deployment workflows.",
  },
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-8">
        {experiences.map((exp) => (
          <div
            key={`${exp.company}-${exp.period}`}
            className="grid sm:grid-cols-[140px_1fr] gap-1.5 sm:gap-6"
          >
            <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 pt-1 tabular-nums">
              {exp.period}
            </span>
            <div>
              <h3 className="text-[15px] font-medium text-neutral-900 dark:text-neutral-100">
                {exp.role}
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                {exp.company}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-2.5">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
