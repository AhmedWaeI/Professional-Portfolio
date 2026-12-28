import Image from "next/image";
import Link from "next/link";
import { Column, Schema } from "@once-ui-system/core";
import { about, baseURL, home, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import styles from "./home.module.scss";

const FEATURED = ["ai-outing-planner", "soulchi", "ai-debate-club"];

const facts = [
  { value: "23", label: "user stories in the client-lead feature I led at LynkFlow" },
  { value: "70+", label: "automated tests written for the Soulchi app" },
  { value: "15", label: "sign-in endpoints built in ASP.NET at Techsa" },
];

const skills = [
  { area: "Backend", items: "Node.js, Express, NestJS, TypeScript, REST, gRPC" },
  { area: "Web", items: "React, React Query, Tailwind CSS" },
  { area: "Mobile", items: "Flutter, Dart, Firebase" },
  { area: "Data and cloud", items: "PostgreSQL, MongoDB, Docker, AWS" },
  { area: "Testing", items: "Jest, Supertest, Vitest, React Testing Library, Playwright" },
  { area: "AI", items: "Gemini, LangChain, LangGraph, scikit-learn" },
];

export default function Home() {
  const projects = getPosts(["src", "app", "work", "projects"]);
  const featured = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p) => p !== undefined,
  );
  const others = projects.filter((p) => !FEATURED.includes(p.slug));

  return (
    <Column maxWidth="m" horizontal="center">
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
      <div className={styles.page}>
        <section className={styles.hero}>
          <div>
            <h1 className={styles.headline}>{home.headline}</h1>
            <p className={styles.intro}>{home.subline}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={`mailto:${person.email}`}>
                Email me
              </a>
              <a className={styles.secondary} href="https://www.linkedin.com/in/ahmedwaels/">
                LinkedIn
              </a>
              <a className={styles.secondary} href="https://github.com/AhmedWaeI">
                GitHub
              </a>
            </div>
          </div>
          <div className={styles.photo}>
            <Image
              src={person.avatar}
              alt="Ahmed Wael"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 380px"
            />
          </div>
        </section>

        <ul className={styles.facts}>
          {facts.map((fact) => (
            <li key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>

        <section>
          <h2 className={styles.title}>Projects</h2>
          <div className={styles.projects}>
            {featured.map((project, index) => (
              <Link key={project.slug} href={`/work/${project.slug}`} className={styles.card}>
                <div className={styles.cover}>
                  <Image
                    src={project.metadata.images[0]}
                    alt=""
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 960px"
                        : "(max-width: 768px) 100vw, 480px"
                    }
                  />
                </div>
                <div className={styles.cardText}>
                  <h3>{project.metadata.title}</h3>
                  <p>{project.metadata.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <ul className={styles.more}>
            {others.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`}>
                  <h3>{project.metadata.title}</h3>
                  <p>{project.metadata.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={styles.title}>Experience</h2>
          <ol className={styles.jobs}>
            {about.work.experiences.map((job) => (
              <li key={job.company}>
                <span className={styles.when}>{job.timeframe}</span>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href={about.path} className={styles.textLink}>
            Read what I did in each role
          </Link>
        </section>

        <section>
          <h2 className={styles.title}>What I work with</h2>
          <dl className={styles.skills}>
            {skills.map((skill) => (
              <div key={skill.area}>
                <dt>{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.contact}>
          <h2>Have a role or a project in mind?</h2>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </section>
      </div>
    </Column>
  );
}
