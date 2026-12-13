import Section from "./Section";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Aegis Software Pvt. Ltd.",
    period: "May 2025 — Present",
    highlights: [
      "Built Admin Portal features for an Online Travel Agency platform using Next.js, .NET, and PostgreSQL.",
      "Developing and maintaining core Hotel Management System ERP modules and database schemas.",
      "Built an automated guest data sync pipeline to the government's Foreign Nationals Management Information System (FNMIS), streaming hotel guest events via Kafka to a background worker.",
      "Optimizing backend APIs, business logic, and UI performance across the legacy ERP system.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "E-Prabidhi Pvt. Ltd.",
    period: "Jun — Jul 2023",
    highlights: [
      "Built data-driven web applications using PHP and relational databases.",
      "Integrated backend APIs with frontend interfaces and learned deployment workflows.",
    ],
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
              <ul className="mt-2.5 space-y-1.5 list-disc pl-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed marker:text-neutral-400 dark:marker:text-neutral-600">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
