import Section from "./Section";

const skillGroups = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", ".NET", "FastAPI"],
  },
  {
    category: "Data & Cloud",
    items: ["PostgreSQL", "Prisma", "Kafka", "RabbitMQ", "AWS"],
  },
  {
    category: "Soft Skills",
    items: ["Code Review", "Communication", "Fast Learner"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-4">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="grid sm:grid-cols-[140px_1fr] gap-2 sm:gap-6 items-baseline"
          >
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs text-neutral-700 bg-neutral-100/80 border border-neutral-200/80 dark:text-neutral-300 dark:bg-neutral-900/80 dark:border-neutral-800 px-2.5 py-1 rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
