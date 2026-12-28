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

      <section className={styles.intro}>
        <div className={styles.who}>
          <div>
            <h1>{person.name}</h1>
            <p>{home.headline}</p>
          </div>
          <Image src="/images/ahmed.jpg" alt="Ahmed Wael" width={96} height={96} priority />
        </div>
        <p>{home.subline}</p>
        <nav className={styles.links} aria-label="Contact">
          <a href={`mailto:${person.email}`}>Email</a>
          <a href="https://github.com/AhmedWaeI">GitHub</a>
          <a href="https://www.linkedin.com/in/ahmedwaels/">LinkedIn</a>
        </nav>
      </section>

      <section>
        <h2>Experience</h2>
        <ol className={styles.jobs}>
          {about.work.experiences.map((job) => (
            <li key={job.company}>
              <span className={styles.when}>{job.timeframe}</span>
              <div>
                <h3>
                  {job.role}, {job.company}
                </h3>
                <p>{JOB_SUMMARY[job.company]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Projects</h2>
        <ul className={styles.projects}>
          {featured.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <Image
                  src={project.metadata.images[0]}
                  alt=""
                  width={416}
                  height={234}
                  sizes="(max-width: 768px) 100vw, 208px"
                />
                <div>
                  <h3>{project.metadata.title}</h3>
                  <p>{project.metadata.summary}</p>
                  <span className={styles.tech}>{project.tech}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className={styles.all}>
          All projects
        </Link>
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

      <section>
        <h2>Education</h2>
        <p>
          <strong>B.S. in Computer Engineering</strong>, Ain Shams University, 2020 to 2025. GPA
          3.35 / 4.
        </p>
      </section>
    </div>
  );
}
