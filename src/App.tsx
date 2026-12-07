import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ResearchProject } from "./content";
import {
  about,
  authorName,
  awards,
  contact,
  education,
  experience,
  lab,
  profile,
  projects,
  publications,
  researchInterests,
  researchProjects,
  skills,
} from "./content";

type IconName =
  | "arrow"
  | "download"
  | "sun"
  | "moon"
  | "menu"
  | "close"
  | "cube"
  | "mail"
  | "github"
  | "linkedin"
  | "scholar"
  | "external";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    moon: <path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    cube: <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10v10M3 7l9 5 9-5" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    github: (
      <path d="M9 20c-4 1-4-2-6-2m12 4v-4c0-1-.3-2-1-2.5 3-.4 6-1.5 6-6A5 5 0 0 0 19 6c.2-1 .1-2-.3-3-2 0-3 1-4 1a13 13 0 0 0-5 0C8 3 7 3 5 3c-.4 1-.5 2-.2 3A5 5 0 0 0 3 9.5c0 4.5 3 5.6 6 6-.7.5-1 1.5-1 2.5v4" />
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" />
      </>
    ),
    scholar: <path d="m2 9 10-6 10 6-10 6L2 9Zm4 3v6c4 3 8 3 12 0v-6M22 9v8" />,
    external: <path d="M14 3h7v7m0-7L10 14M10 3H4v17h17v-6" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/** Resolve a file placed in /public so it works under any base path. */
const asset = (file: string) => `${import.meta.env.BASE_URL}${file.replace(/^\//, "")}`;

const visibleResearch = researchProjects.filter((p) => p.title.trim());
const visibleAwards = awards.filter((a) => a.title.trim());
const profileLinks = [
  { label: "LinkedIn", icon: "linkedin" as const, url: contact.linkedin },
  { label: "GitHub", icon: "github" as const, url: contact.github },
  { label: "Google Scholar", icon: "scholar" as const, url: contact.scholar },
].filter((l) => l.url.trim());

const sections = [
  { id: "about", label: "About", show: true },
  { id: "research", label: "Research", show: true },
  { id: "projects", label: "Projects", show: projects.length > 0 },
  { id: "experience", label: "Experience", show: experience.length > 0 },
  { id: "education", label: "Education", show: true },
  { id: "skills", label: "Skills", show: skills.length > 0 },
  { id: "contact", label: "Contact", show: true },
].filter((s) => s.show);

const sectionNumber = (id: string) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

function Heading({ id, title }: { id: string; title: string }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">
          <span>{sectionNumber(id)} /</span> {title.toUpperCase()}
        </div>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

function CVLink({ className = "button" }: { className?: string }) {
  if (!profile.cv) return null;
  return (
    <a className={className} href={asset(profile.cv)} target="_blank" rel="noreferrer">
      Download CV <Icon name="download" size={16} />
    </a>
  );
}

/** Bold your own name inside an author list. */
function Authors({ text }: { text: string }) {
  const parts = text.split(authorName);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <strong>{authorName}</strong>}
        </span>
      ))}
    </>
  );
}

function ResearchArt({ kind }: { kind: ResearchProject["art"] }) {
  return (
    <div className={`artwork art-${kind}`} aria-hidden="true">
      <div className="art-grid" />
      {kind === "compression" ? (
        <div className="compression-scene">
          <div className="block-image">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{ opacity: 0.15 + ((i * 7) % 10) / 14 }} />
            ))}
          </div>
          <div className="smooth-image" />
          <span className="coordinate">2D / 3D / COMPRESSION</span>
        </div>
      ) : kind === "haptic" ? (
        <div className="haptic-scene">
          <div className="shape circle" />
          <div className="shape square" />
          <svg viewBox="0 0 100 100" className="shape triangle">
            <path d="M50 8 94 88H6Z" />
          </svg>
          <div className="stylus" />
          <span className="coordinate">TOUCH / SHAPE / HAPTICS</span>
        </div>
      ) : kind === "depth" ? (
        <div className="cube-scene">
          <div className="wire-cube" />
          <div className="wire-cube cube-two" />
          <div className="orbit" />
          <span className="coordinate">DEPTH / DISTANCE / PERCEPTION</span>
        </div>
      ) : (
        <div className="gaze-scene">
          <div className="gaze-orbit" />
          <div className="gaze-orbit o2" />
          <div className="gaze-orbit o3" />
          <div className="gaze-dot d1" />
          <div className="gaze-dot d2" />
          <div className="gaze-dot d3" />
          <svg viewBox="0 0 400 200">
            <path d="m80 140 100-80 72 55 70-80" />
          </svg>
          <span className="coordinate">GAZE / ATTENTION / INTERACTION</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("mahsa-theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuButton.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [
          menuButton.current,
          ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a") ?? []),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth > 760 && setMenu(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menu]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark full-wordmark" href="#top" aria-label={`${profile.name}, back to top`}>
          {profile.name}
          <span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              href={`#${id}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
            onClick={() => setDark(!dark)}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <CVLink className="button nav-cv" />
          <button
            ref={menuButton}
            className="icon-button menu-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {menu && (
        <div className="mobile-menu" id="mobile-menu" ref={menuRef}>
          <nav aria-label="Mobile navigation">
            {sections.map(({ id, label }, index) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {label}
                <Icon name="arrow" />
              </a>
            ))}
          </nav>
          <CVLink />
        </div>
      )}

      <main id="main">
        {/* HERO */}
        <section className="hero container" id="top">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" /> COMPUTER SCIENCE · HCI · VR · VISION SCIENCE
            </div>
            <h1>
              Hi, I’m
              <br />
              {profile.name}
              <span className="red">.</span>
            </h1>
            <p className="hero-description hero-academic">{profile.tagline}</p>
            <p className="hero-affiliation plain-affiliation">{profile.affiliation}</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#research">
                View research <Icon name="arrow" size={17} />
              </a>
              <CVLink className="button hero-cv" />
            </div>
          </div>
          <figure className="portrait-card">
            {profile.photo ? (
              <img
                className="portrait-frame portrait-photo"
                src={asset(profile.photo)}
                alt={`Portrait of ${profile.name}`}
                fetchPriority="high"
              />
            ) : (
              <div className="portrait-frame" aria-hidden="true">
                <svg viewBox="0 0 520 620" fill="none">
                  <circle cx="260" cy="216" r="91" />
                  <path d="M87 598v-54c0-99 78-179 173-179s173 80 173 179v54" />
                </svg>
              </div>
            )}
            <figcaption className="portrait-caption">
              <span>{profile.name.toUpperCase()}</span>
              <span>TORONTO, CANADA</span>
            </figcaption>
          </figure>
        </section>

        {/* RESEARCH INTERESTS */}
        <div className="research-interest container">
          <span>RESEARCH INTERESTS</span>
          <p>
            {researchInterests.statement}
            {researchInterests.graduateGoal && (
              <>
                {" "}
                <strong>{researchInterests.graduateGoal}</strong>
              </>
            )}
          </p>
        </div>

        {/* ABOUT */}
        <section className="section about-section container" id="about">
          <Heading id="about" title="About" />
          <div className="about-academic">
            <p className="about-lead">{about.lead}</p>
            <div className="about-copy">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="interest-tags">
                {about.interests.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="section research-section" id="research">
          <div className="container">
            <Heading id="research" title="Research" />
            <div className="lab-card">
              <div className="lab-symbol">
                <Icon name="cube" size={31} />
              </div>
              <div className="lab-info">
                <span className="small-label">LAB AFFILIATION</span>
                <h3>{lab.name}</h3>
                <p>{lab.institution}</p>
                <p className="lab-role">
                  {[
                    lab.role,
                    lab.startDate && `${lab.startDate} – present`,
                    lab.supervisor && `Supervisor: ${lab.supervisor}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              {lab.url && (
                <a className="text-link" href={lab.url} target="_blank" rel="noreferrer">
                  Visit the lab <Icon name="external" size={15} />
                </a>
              )}
            </div>
            {visibleResearch.length > 0 && (
              <div className={`research-grid count-${visibleResearch.length}`}>
                {visibleResearch.map((item, index) => (
                  <article className="research-card" key={item.title}>
                    <ResearchArt kind={item.art} />
                    <div className="research-card-body">
                      <div className="card-topline">
                        <span className="small-label">
                          RESEARCH PROJECT {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.status && (
                          <span className="research-status">
                            <span />
                            {item.status}
                          </span>
                        )}
                      </div>
                      <h3>{item.title}</h3>
                      {item.summary && <p>{item.summary}</p>}
                      {(item.contribution.length > 0 || item.tools) && (
                        <dl className="research-details">
                          {item.contribution.length > 0 && (
                            <div>
                              <dt>My contribution</dt>
                              <dd>
                                <ul>
                                  {item.contribution.map((c) => (
                                    <li key={c}>{c}</li>
                                  ))}
                                </ul>
                              </dd>
                            </div>
                          )}
                          {item.tools && (
                            <div>
                              <dt>Methods & tools</dt>
                              <dd>{item.tools}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
            {publications.length > 0 && (
              <div className="publications">
                <h3>Publications</h3>
                <ol>
                  {publications.map((pub) => (
                    <li className="publication" key={pub.title}>
                      <div>
                        <h4>{pub.title}</h4>
                        <p>
                          {pub.authors ? <Authors text={pub.authors} /> : pub.role}
                          {pub.venue && <> · <em>{pub.venue}</em></>}
                        </p>
                      </div>
                      <div className="publication-meta">
                        {pub.status && <span className="outline-tag">{pub.status}</span>}
                        {pub.link && (
                          <a
                            className="text-link"
                            href={pub.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${pub.title} (DOI)`}
                          >
                            DOI <Icon name="external" size={14} />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* PROJECTS (hidden until content.ts has at least one project) */}
        {projects.length > 0 && (
          <section className="section container" id="projects">
            <Heading id="projects" title="Projects" />
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-card-title">
                    <div>
                      {project.category && (
                        <span className="small-label">{project.category.toUpperCase()}</span>
                      )}
                      <h3>{project.title}</h3>
                    </div>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-bottom">
                    <div className="tags">
                      {project.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.github && (
                        <a
                          className="icon-button"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code on GitHub`}
                        >
                          <Icon name="github" size={19} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          className="icon-button"
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                        >
                          <Icon name="external" size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <section className="section container" id="experience">
            <Heading id="experience" title="Experience & Leadership" />
            <div className="experience-list">
              {experience.map((job) => (
                <article className="experience-item" key={job.role + job.organization}>
                  <div className="experience-when">
                    <span>{job.dates}</span>
                    <small>{job.location}</small>
                  </div>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="experience-org">{job.organization}</p>
                    <ul>
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* EDUCATION */}
        <section className="section education-section" id="education">
          <div className="container">
            <Heading id="education" title="Education & Awards" />
            <div className="education-grid">
              <div className="education-timeline">
                <div className="timeline-dot" />
                <span className="small-label">UNDERGRADUATE</span>
                <h3>{education.degree}</h3>
                <p className="university">{education.school}</p>
                <p className="education-faculty">{education.faculty}</p>
                {(education.expectedGraduation || education.gpa) && (
                  <p className="education-meta">
                    {[
                      education.expectedGraduation &&
                        `Expected graduation: ${education.expectedGraduation}`,
                      education.gpa && `GPA ${education.gpa}`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                {education.coursework.length > 0 && (
                  <>
                    <span className="small-label coursework-label">RELEVANT COURSEWORK</span>
                    <div className="tags course-tags">
                      {education.coursework.map((course) => (
                        <span key={course}>{course}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
              {visibleAwards.length > 0 && (
                <div className="awards">
                  <span className="small-label awards-label">AWARDS & HONOURS</span>
                  {visibleAwards.map((award, index) => (
                    <article className="award" key={award.title}>
                      <span className="award-number">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h3>{award.title}</h3>
                        <p>{award.source}</p>
                        {award.detail && <p className="award-detail">{award.detail}</p>}
                      </div>
                      {award.date && <span className="award-date">{award.date}</span>}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        {skills.length > 0 && (
          <section className="section container" id="skills">
            <Heading id="skills" title="Skills" />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <div className="skill-group" key={group.title}>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                    <Icon name="cube" size={22} />
                  </span>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.items.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container contact-academic">
            <div>
              <Heading id="contact" title="Contact" />
              <p>{contact.message}</p>
            </div>
            {(contact.email || profileLinks.length > 0 || profile.cv) && (
              <div className="contact-actions">
                {contact.email && (
                  <a className="email-button" href={`mailto:${contact.email}`}>
                    <span>
                      <small>EMAIL</small>
                      {contact.email}
                    </span>
                    <Icon name="mail" size={24} />
                  </a>
                )}
                {(profileLinks.length > 0 || profile.cv) && (
                  <div className="profile-links">
                    {profileLinks.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                        <Icon name={link.icon} size={20} />
                        {link.label}
                      </a>
                    ))}
                    {profile.cv && (
                      <a href={asset(profile.cv)} target="_blank" rel="noreferrer">
                        <Icon name="download" size={18} />
                        CV (PDF)
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <a className="wordmark full-wordmark" href="#top">
          {profile.name}
          <span>.</span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a className="back-to-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
