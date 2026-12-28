import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "Ahmed",
  lastName: "Wael",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "ahmedwael130@gmail.com",
  location: "Africa/Cairo", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Arabic"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the
      intersection of creativity and engineering.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/ahmedwaei",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ahmedwaels/",
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@ahmedwael____",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}, ${person.role}`,
  description: "Software engineer in Cairo working with Node.js, TypeScript, React, PostgreSQL and Flutter.",
  headline: <>I build the backend, the web app and the mobile app.</>,
  featured: {
    display: false,
    title: <></>,
    href: "/work/ai-outing-planner",
  },
  subline: (
    <>
      I’m Ahmed Wael, a software engineer in Cairo. At LynkFlow I work on a
      real-estate platform with Node.js, TypeScript, PostgreSQL and React.
      Before that I was the only Flutter developer on an app released on
      Google Play.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} in Cairo, Egypt`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/ahmed-wael-zdj1kt/30min",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I’m a software engineer in Cairo with a computer engineering degree from
        Ain Shams University (GPA 3.35 / 4). I work across the backend, the web
        app and the mobile app, and I like owning a feature from the database to
        the screen. I also build AI agents and browser tools in my own time.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "LynkFlow",
        timeframe: "Aug 2026 - Present",
        role: "Associate Software Engineer",
        achievements: [
          <>
            Built the user-management service (Node.js, Express, TypeScript,
            PostgreSQL) for a multi-tenant real-estate platform, and the
            organization module across backend and React.
          </>,
          <>
            Implemented the brokerage onboarding workflow across three services:
            company verification, KYC, approvals and contract signing.
          </>,
          <>
            Delivered a 23-story client-lead epic with lead routing, duplicate
            detection, expiry and renewal rules, and SLA tracking.
          </>,
          <>
            Test with Jest, Supertest, React Testing Library and Playwright,
            shipping through GitHub Actions with coverage gates.
          </>,
        ],
        images: [],
      },
      {
        company: "SOULCHI International",
        timeframe: "Oct 2024 - May 2025",
        role: "Junior FullStack Developer",

        achievements: [
          <>
            Sole Flutter developer on a live Google Play app, from first commit
            to production release.
          </>,
          <>
            Set up testing from zero: 70+ unit and integration tests covering
            every page and core function.
          </>,
          <>
            Assisted extensively with Firebase integration and explored AI
            technologies like LangChain and LangGraph.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-02/soulchi1.jpeg",
            alt: "Soulchi app screen",
            width: 9,
            height: 16,
          },
          {
            src: "/images/projects/project-02/soulchi2.jpeg",
            alt: "Soulchi app screen",
            width: 9,
            height: 16,
          },
          {
            src: "/images/projects/project-02/soulchi3.jpeg",
            alt: "Soulchi app screen",
            width: 9,
            height: 16,
          },

          {
            src: "/images/projects/project-02/soulchi5.jpeg",
            alt: "Soulchi app screen",
            width: 9,
            height: 16,
          },
        ],
      },
      {
        company: "Techsa",
        timeframe: "July 2024 - September 2024",
        role: "FullStack Engineer Intern",
        achievements: [
          <>
            Contributed to the development of the Merge application, focusing on
            freight matching algorithms and their implementation.
          </>,
          <>
            Implemented authentication and authorization features across both
            backend (ASP.NET) and frontend (Flutter) platforms.
          </>,
        ],
        images: [],
      },
      {
        company: "Global Brands Group",
        timeframe: "July 2024 - September 2024",
        role: "Cloud Engineer Intern",
        achievements: [
          <>
            Acquired hands-on experience in deploying web applications on AWS
            instances, ensuring scalable and reliable performance. Implemented
            auto-scaling solutions to dynamically adjust the number of instances
            based on server load.
          </>,
          <>
            Configured load balancers to efficiently distribute traffic across
            multiple instances, enhancing application availability.
          </>,
          <>
            Developed ACL rules, firewall settings, and security groups to
            enforce robust security measures and protect cloud resources.{" "}
          </>,
        ],
        images: [],
      },
      {
        company: "Technocolabs",
        timeframe: "July 2023 - September 2023",
        role: "Data Analysis Intern",
        achievements: [
          <>
            Crafted a machine learning model to predict song popularity by
            scraping song data from Spotify APIs, extracting audio features from
            choruses, and raising accuracy from 50% to 75%.
          </>,
          <>
            Built a website with Spotify integration that classifies
            user-uploaded songs or Spotify links as popular or non-popular using
            the machine learning model.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Ain Shams University, Faculty of Engineering",
        description: (
          <>B.S. in Computer Engineering, 2020 to 2025. GPA 3.35 / 4.</>
        ),
      },
      {
        name: "Relevant Coursework",
        description: (
          <>
            Algorithms, Database, Advanced Database Systems, Machine Learning
            and Pattern Recognition, Design of Compilers, Artificial
            Intelligence, Operating Systems, Computer Networks, Big-Data
            Analytics, Software Design Patterns.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Programming Languages",
        description: <>TypeScript, JavaScript, Python, Dart, C++, Java</>,
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Frameworks",
        description: <>Node.js, Express, NestJS, React, Flutter, ASP.NET, Django</>,
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Databases, cloud and tools",
        description: (
          <>
            PostgreSQL, MongoDB, Docker, AWS, GitHub Actions, Jest, Playwright,
            Tailwind CSS, LangChain, LangGraph, scikit-learn.
          </>
        ),
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Concepts",
        description: (
          <>
            Microservices, Multi-tenancy, RBAC, RESTful APIs, gRPC, Design
            Patterns, OOP, Data Structures.
          </>
        ),
        images: [],
      },
    ],
  },
};

const blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Mobile, web, cloud and AI projects by ${person.name}.`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
