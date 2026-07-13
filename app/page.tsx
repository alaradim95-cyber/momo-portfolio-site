import Image from "next/image";

const projects = [
  {
    number: "02",
    title: "Java & Spring Boot practice",
    description:
      "A learning repository that grows from object-oriented Java into layered REST APIs, JPA/PostgreSQL, automated tests, and CI/CD.",
    tags: ["Java", "Spring Boot", "JUnit", "PostgreSQL"],
    href: "https://github.com/alaradim95-cyber/java-fundamentals-practice",
  },
  {
    number: "03",
    title: "Guess the Word",
    description:
      "A React word game packaged as versioned production Docker images and published through an automated GitHub Actions workflow.",
    tags: ["React", "Vite", "Docker", "GitHub Actions"],
    href: "https://github.com/alaradim95-cyber/guess-the-word-react",
  },
  {
    number: "04",
    title: "Instagram base app",
    description:
      "A Firebase-backed React social feed exploring authentication, real-time data, reusable components, and signed-in interactions.",
    tags: ["React", "Firebase", "Authentication"],
    href: "https://github.com/alaradim95-cyber/instagram-base-app",
  },
  {
    number: "05",
    title: "React Native tools",
    description:
      "A mobile learning app using Expo Router, location permissions and coordinates, and a live camera preview.",
    tags: ["React Native", "Expo", "TypeScript"],
    href: "https://github.com/alaradim95-cyber/react-native-expo-tools",
  },
  {
    number: "06",
    title: "High Card",
    description:
      "A restartable two-player card game with a shuffled 52-card deck, round scoring, and component-driven React UI.",
    tags: ["React", "JavaScript", "Game logic"],
    href: "https://github.com/alaradim95-cyber/high-card-react",
  },
];

const toolkit = [
  ["Backend", "Java · Spring Boot · REST APIs · Spring Data JPA"],
  ["Frontend", "React · Vite · JavaScript · React Native"],
  ["Data", "PostgreSQL · H2 · Firebase"],
  ["Quality", "JUnit · Mockito · Vitest · React Testing Library"],
  ["Delivery", "Docker · Docker Compose · GitHub Actions · CI/CD"],
  ["Security & insight", "CodeQL · Trivy · Prometheus"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Momo Alaradi — home">
          <span className="brand-mark">MA</span>
          <span>Mohamed Alaradi</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#toolkit">Toolkit</a>
        </nav>
        <a
          className="header-link"
          href="https://github.com/alaradim95-cyber"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack software engineering</p>
          <h1>
            I connect thoughtful interfaces to{" "}
            <span>dependable backends.</span>
          </h1>
          <p className="hero-intro">
            I&apos;m Mohamed “Momo” Alaradi. Through the SkillsUnion × Tamkeen
            programme, I turn each module into practical, tested software—from
            React screens and Spring Boot APIs to databases, containers, and
            security checks.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/alaradim95-cyber/taskflow-capstone"
              target="_blank"
              rel="noreferrer"
            >
              View TaskFlow <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <aside className="hero-note" aria-label="Current focus">
          <span className="note-index">CURRENT / 2026</span>
          <p>
            Completing the SkillsUnion × Tamkeen curriculum and strengthening
            TaskFlow as a portfolio-ready full-stack capstone.
          </p>
          <div className="status-line">
            <span aria-hidden="true" />
            Building in public
          </div>
        </aside>
      </section>

      <section className="proof-strip" aria-label="TaskFlow verification">
        <div>
          <strong>22</strong>
          <span>backend tests</span>
        </div>
        <div>
          <strong>8</strong>
          <span>frontend tests</span>
        </div>
        <div>
          <strong>0</strong>
          <span>TaskFlow npm audit</span>
        </div>
        <div>
          <strong>Green</strong>
          <span>CI & CodeQL</span>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Proof, not placeholders.</h2>
          <p>
            Each project marks a real step in my learning—from fundamentals to
            an integrated full-stack system.
          </p>
        </div>

        <article className="featured-project">
          <div className="featured-copy">
            <span className="project-number">01 / FLAGSHIP</span>
            <h3>TaskFlow</h3>
            <p className="project-lead">
              A responsive task-management product built across the complete
              development path.
            </p>
            <p>
              React and Axios power the interface. Spring Boot exposes a
              validated REST API. PostgreSQL keeps data persistent. Docker
              Compose runs the stack, while GitHub Actions, CodeQL, Trivy, and
              Prometheus provide engineering evidence beyond the happy path.
            </p>
            <ul className="tag-list" aria-label="TaskFlow technologies">
              {["React", "Spring Boot", "PostgreSQL", "Docker", "CI", "Prometheus"].map(
                (tag) => <li key={tag}>{tag}</li>,
              )}
            </ul>
            <div className="project-links">
              <a
                href="https://github.com/alaradim95-cyber/taskflow-capstone"
                target="_blank"
                rel="noreferrer"
              >
                Explore the repository <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/alaradim95-cyber/taskflow-capstone/actions"
                target="_blank"
                rel="noreferrer"
              >
                See verified checks <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="product-frame">
            <div className="frame-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>TaskFlow / tasks</em>
            </div>
            <Image
              src="/taskflow-desktop.png"
              alt="TaskFlow desktop task detail showing status, priority, assignee, and due date"
              width={1200}
              height={800}
              priority
            />
          </div>
        </article>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span className="project-number">{project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <a href={project.href} target="_blank" rel="noreferrer">
                View project <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <p className="eyebrow">How I work</p>
          <h2>Small steps. Clear responsibilities. Visible evidence.</h2>
        </div>
        <div className="principles">
          <p>
            I build in verifiable increments, keep controllers thin, and give
            each layer a clear job. Tests cover behavior and failure paths—not
            only the demo sequence.
          </p>
          <p>
            I document what a project does and why decisions were made. I keep
            unfinished work labeled honestly, then improve it as my skills
            grow.
          </p>
        </div>
      </section>

      <section className="toolkit-section" id="toolkit">
        <div className="section-heading compact">
          <p className="eyebrow">Toolkit</p>
          <h2>The pieces I connect.</h2>
        </div>
        <dl className="toolkit-list">
          {toolkit.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="closing-section">
        <p className="eyebrow">Keep exploring</p>
        <h2>See the code, the decisions, and the progress.</h2>
        <a
          className="button button-light"
          href="https://github.com/alaradim95-cyber"
          target="_blank"
          rel="noreferrer"
        >
          Visit my GitHub profile <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer>
        <span>Mohamed “Momo” Alaradi</span>
        <span>Learning and building in public · 2026</span>
      </footer>
    </main>
  );
}
