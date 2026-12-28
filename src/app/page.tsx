import Image from "next/image";
import Link from "next/link";
import { Schema } from "@once-ui-system/core";
import type { IconType } from "react-icons";
import { HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiJest,
  SiMongodb,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { about, baseURL, home, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import styles from "./home.module.scss";

const FEATURED = [
  { slug: "ai-outing-planner", tech: ["Flutter", "Node.js", "MongoDB", "Gemini"] },
  { slug: "ai-debate-club", tech: ["JavaScript", "Chrome APIs"] },
  { slug: "soulchi", tech: ["Flutter", "Firebase", "70+ tests"] },
];

const TOOLS: { name: string; icon: IconType }[] = [
  { name: "TypeScript", icon: SiTypescript },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "NestJS", icon: SiNestjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "React", icon: SiReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Flutter", icon: SiFlutter },
  { name: "Firebase", icon: SiFirebase },
  { name: "Python", icon: SiPython },
  { name: "Docker", icon: SiDocker },
  { name: "Jest", icon: SiJest },
  { name: "GitHub Actions", icon: SiGithubactions },
];

const JOB_SUMMARY: Record<string, string> = {
  LynkFlow:
    "User management, brokerage onboarding and a 23-story client-lead feature across Node.js services and React.",
  "SOULCHI International":
    "The only Flutter developer, from the first commit to the Google Play release.",
  Techsa: "15 authentication endpoints in ASP.NET, serving REST and gRPC clients.",
  "Global Brands Group": "Load-balanced, auto-scaling web apps on AWS.",
  Technocolabs: "A song-popularity model that went from 50% to 75% accuracy.",
};

export default function Home() {
  const projects = getPosts(["src", "app", "work", "projects"]);
  const featured = FEATURED.flatMap(({ slug, tech }) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ ...project, tech }] : [];
  });
  const others = projects.filter((p) => !FEATURED.some((f) => f.slug === p.slug));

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

      <section className={styles.hero}>
        <div>
          <p className={styles.who}>
            <strong>{person.name}</strong> Cairo, Egypt
          </p>
          <h1>{home.headline}</h1>
          <p>{home.subline}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={`mailto:${person.email}`}>
              Email me
            </a>
            <a href="https://github.com/AhmedWaeI">GitHub</a>
            <a href="https://www.linkedin.com/in/ahmedwaels/">LinkedIn</a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image
            src="/images/ahmed-blue.jpg"
            alt="Ahmed Wael"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 420px"
          />
        </div>
      </section>

      <section className={styles.projects} aria-label="Projects">
        {featured.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className={styles.project}>
            <div className={styles.projectText}>
              <h2>{project.metadata.title}</h2>
              <p>{project.metadata.summary}</p>
              <ul className={styles.tags}>
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className={styles.more}>
                See the project <HiArrowRight aria-hidden />
              </span>
            </div>
            <div className={styles.cover}>
              <Image
                src={project.metadata.images[0]}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 640px"
              />
            </div>
          </Link>
        ))}
        <div className={styles.small}>
          {others.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`}>
              <h3>
                {project.metadata.title} <HiArrowUpRight aria-hidden />
              </h3>
              <p>{project.metadata.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.split}>
        <h2>Experience</h2>
        <div>
          <ol className={styles.jobs}>
            {about.work.experiences.map((job) => (
              <li key={job.company}>
                <div className={styles.jobHead}>
                  <h3>{job.company}</h3>
                  <span>{job.timeframe}</span>
                </div>
                <strong>{job.role}</strong>
                <p>{JOB_SUMMARY[job.company]}</p>
              </li>
            ))}
          </ol>
          <Link href={about.path} className={styles.more}>
            Full work history <HiArrowRight aria-hidden />
          </Link>
        </div>
      </section>

      <section className={styles.split}>
        <h2>Tools I use</h2>
        <ul className={styles.tools}>
          {TOOLS.map(({ name, icon: Icon }) => (
            <li key={name}>
              <Icon aria-hidden />
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.contact}>
        <h2>Let’s talk</h2>
        <a href={`mailto:${person.email}`}>{person.email}</a>
      </section>
    </div>
  );
}
