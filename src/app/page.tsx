import Image from "next/image";
import Link from "next/link";
import { Schema } from "@once-ui-system/core";
import { about, baseURL, home, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import styles from "./home.module.scss";

const FEATURED = [
  { slug: "ai-outing-planner", tech: "Flutter, Node.js, MongoDB, Gemini" },
  { slug: "ai-debate-club", tech: "JavaScript, Chrome APIs" },
  { slug: "soulchi", tech: "Flutter, Firebase" },
];

const SKILLS = [
  { area: "Backend", items: "Node.js, Express, NestJS, TypeScript, PostgreSQL, MongoDB" },
  { area: "Frontend", items: "React, React Query, Tailwind CSS" },
  { area: "Mobile", items: "Flutter, Dart, Firebase" },
  { area: "Testing", items: "Jest, Supertest, React Testing Library, Playwright" },
  { area: "Cloud and AI", items: "Docker, AWS, GitHub Actions, Gemini, LangChain" },
];

const JOB_SUMMARY: Record<string, string> = {
  LynkFlow:
    "User management, brokerage onboarding and a 23-story client-lead feature, across Node.js services and React.",
  "Soulchi International":
    "The only Flutter developer, from the first commit to the Google Play release. Wrote 70+ tests.",
  Techsa: "Built 15 authentication endpoints in ASP.NET, serving REST and gRPC clients.",
  "Global Brands Group": "Deployed load-balanced, auto-scaling web apps on AWS.",
  Technocolabs: "Built a song-popularity model that went from 50% to 75% accuracy.",
};

export default function Home() {
  const projects = getPosts(["src", "app", "work", "projects"]);
  const featured = FEATURED.flatMap(({ slug, tech }) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ ...project, tech }] : [];
  });

  return (
    <div className={styles.page}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <section>
        <h1>{home.headline}</h1>
        <p className={styles.lead}>{home.subline}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${person.email}`}>
            Get in touch
          </a>
          <a href="https://github.com/AhmedWaeI">GitHub</a>
          <a href="https://www.linkedin.com/in/ahmedwaels/">LinkedIn</a>
        </div>
      </section>

      <section>
        <h2>Selected work</h2>
        <div className={styles.projects}>
          {featured.map((project, index) => (
            <Link key={project.slug} href={`/work/${project.slug}`}>
              <div className={styles.cover}>
                <Image
                  src={project.metadata.images[0]}
                  alt=""
                  fill
                  priority={index === 0}
                  sizes={
                    index === 0 ? "(max-width: 768px) 100vw, 1080px" : "(max-width: 768px) 100vw, 530px"
                  }
                />
              </div>
              <h3>{project.metadata.title}</h3>
              <p>{project.metadata.summary}</p>
              <span className={styles.tech}>{project.tech}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Experience</h2>
        <ol className={styles.jobs}>
          {about.work.experiences.map((job) => (
            <li key={job.company}>
              <h3>{job.company}</h3>
              <div>
                <strong>{job.role}</strong>
                <p>{JOB_SUMMARY[job.company]}</p>
              </div>
              <span>{job.timeframe}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className={styles.skills}>
          {SKILLS.map(({ area, items }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
