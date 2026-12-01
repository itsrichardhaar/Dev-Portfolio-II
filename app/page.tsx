// app/page.tsx
import Link from "next/link";
import HomeShell from "@/components/HomeShell";
import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import { RevealGroup, RevealParagraph } from "@/components/Reveal";
import { featuredProjects } from "@/data/projects";
import { experience } from "@/data/site";

export default function HomePage() {
  const featured = featuredProjects();

  return (
    <HomeShell>
      <Section id="about" title="About">
        <RevealGroup className="space-y-4">
          <RevealParagraph>
            As a full-stack engineer, I thrive working in a team to design, build, and optimize software solutions, web
            applications, automation workflows, and AI-powered solutions. I enjoy solving complex technical challenges and
            finding innovative ways to improve efficiency, streamline operations, and deliver measurable business value.  My
            background has equipped me with the skills to create secure, scalable, realiable systems that meet the needs of
            users while maitaining a high standard of code quality.
          </RevealParagraph>

          <RevealParagraph>
            My experience spans the entire development lifecycle from building UI components and backend APIs to integrating
            cloud services, databases, and AI technologies into production-ready applications. I value collaborating with teams
            and continually learning new technologies to stay at the forefront of software and application engineering.
          </RevealParagraph>

          <RevealParagraph>
            My primary focus is leading the engineering team at{" "}
            <a
              href="https://springerstudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white no-underline hover:underline"
            >
              Springer Studios
            </a>{" "}
            and contributing to the development of user-centric, intelligent systems.
          </RevealParagraph>

          <RevealParagraph>
            In my spare time, I enjoy traveling, skiing in the rockies, or hanging somewhere on the NC coast.
            My home base is currently Raleigh, NC.
          </RevealParagraph>
        </RevealGroup>
      </Section>

      <Section id="experience" title="Experience" className="rounded-xl">
        <Timeline items={experience} />

        <div className="mt-8">
          <Link
            href="/Richard_Haar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm font-medium text-copy no-underline"
          >
            View full resume →
          </Link>
        </div>
      </Section>

      <Section
        id="projects"
        title="Featured Projects"
        subtitle="A few recent favorites - see the full archive for more."
      >
        <div className="not-prose">
          {featured.map((proj) => (
            <ProjectCard key={proj.slug} project={proj} />
          ))}
        </div>

        <div className="mt-8">
          <Link href="/archive" className="link-underline text-sm font-medium text-copy no-underline">
            View full project archive →
          </Link>
        </div>
      </Section>
    </HomeShell>
  );
}
