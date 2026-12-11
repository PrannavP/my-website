import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
        <p>
          I&apos;m a Bachelor&apos;s in Computer Applications graduate with a strong passion for full-stack development.
          I enjoy building scalable web applications, exploring cloud technologies, and continuously improving my skills across the tech stack.
        </p>
        <p>
          Beyond coding, I&apos;m an aviation enthusiast fascinated by aircraft and I love diving into immersive video games that combine creativity and strategy.
          My goal is to blend my technical expertise and curiosity to create impactful, real-world solutions while pursuing my interests in both technology and aviation.
        </p>
      </div>
    </Section>
  );
}
