
"use client";

import { useEffect, useRef, useState } from "react";

const profile = {
  name: "K. SANTHOSH",
  role: "AI & Machine Learning Student",
  email: "kuruvasanth555@gmail.com",
  github: "https://github.com/SANTHOSH5K",
  linkedin: "https://www.linkedin.com/in/kuruvasanthosh/",
  leetcode: "https://leetcode.com/u/santhosh55k/",
  resume: "/resume.pdf",
};

const skills = [
  {
    number: "01",
    title: "Programming",
    description: "The fundamentals behind reliable software.",
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description: "Understanding data, models, and intelligent systems.",
    items: ["Machine Learning", "Deep Learning", "Scikit-learn", "Model Evaluation"],
  },
  {
    number: "03",
    title: "Generative AI",
    description: "Exploring modern language models and AI applications.",
    items: ["LLMs", "Prompt Engineering", "RAG", "Transformers"],
  },
  {
    number: "04",
    title: "Data Science",
    description: "Turning raw data into useful information.",
    items: ["NumPy", "Pandas", "Matplotlib", "Data Preprocessing"],
  },
  {
    number: "05",
    title: "Databases",
    description: "Working with structured data and database systems.",
    items: ["MySQL", "DBMS", "SQL Queries"],
  },
  {
    number: "06",
    title: "Tools & Workflow",
    description: "Tools for building, experimenting, and collaborating.",
    items: ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab"],
  },
];

const education = [
  {
    period: "2025 — 2028",
    level: "UNDERGRADUATE",
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    institution: "Sir C. V. Raman Institute of Technology and Sciences",
    location: "Tadipatri, Andhra Pradesh",
    result: "Currently pursuing",
  },
  {
    period: "2022 — 2025",
    level: "DIPLOMA",
    title: "Diploma — Computer Science and Engineering",
    institution: "Sir C. V. Raman Institute of Technology and Sciences",
    location: "Tadipatri, Andhra Pradesh",
    result: "71.6%",
  },
  {
    period: "2021 — 2022",
    level: "SECONDARY EDUCATION",
    title: "SSC",
    institution: "Christ The King High School",
    location: "Tadipatri, Andhra Pradesh",
    result: "65.17%",
  },
];

const certifications = [
  {
    title: "GenAI Powered Data Analytics",
    issuer: "Tata · Forage",
    date: "August 2025",
    href: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_JaGbj5XgeLNevAECM_1755361068603_completion_certificate.pdf",
  },
  {
    title: "Cybersecurity Analyst",
    issuer: "Tata · Forage",
    date: "August 2025",
    href: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_JaGbj5XgeLNevAECM_1755362325554_completion_certificate.pdf",
  },
];

const principles = [
  {
    number: "01",
    title: "Strong fundamentals",
    text: "Understand the foundations before reaching for complexity.",
  },
  {
    number: "02",
    title: "Curiosity with purpose",
    text: "Explore new ideas, question assumptions, and keep learning.",
  },
  {
    number: "03",
    title: "Build with intention",
    text: "Focus on thoughtful engineering and technology that is useful.",
  },
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 15 15 5M6 5h9v9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 3v13m-5-5 5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OrbitalMark() {
  return (
    <div className="orbital-mark" aria-label="Abstract blue orbital visual">
      <div className="orbital-glow" />
      <div className="orbital-ring orbital-ring-one" />
      <div className="orbital-ring orbital-ring-two" />
      <div className="orbital-ring orbital-ring-three" />
      <div className="orbital-core">
        <span>S</span>
      </div>
      <i className="orbital-dot orbital-dot-one" />
      <i className="orbital-dot orbital-dot-two" />
      <i className="orbital-dot orbital-dot-three" />
      <div className="orbital-cross orbital-cross-one" />
      <div className="orbital-cross orbital-cross-two" />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const musicFrame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const revealItems =
      document.querySelectorAll<HTMLElement>(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const art = document.querySelector<HTMLElement>(".hero-art");
    const mark = art?.querySelector<HTMLElement>(".orbital-mark");

    if (!art || !mark) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = art.getBoundingClientRect();

      const x =
        (event.clientX - (rect.left + rect.width / 2)) /
        (rect.width / 2);

      const y =
        (event.clientY - (rect.top + rect.height / 2)) /
        (rect.height / 2);

      const tiltX = Math.max(-10, Math.min(10, -y * 10));
      const tiltY = Math.max(-13, Math.min(13, x * 13));

      mark.style.setProperty("--tilt-x", `${tiltX}deg`);
      mark.style.setProperty("--tilt-y", `${tiltY}deg`);
    };

    const resetPointer = () => {
      mark.style.setProperty("--tilt-x", "0deg");
      mark.style.setProperty("--tilt-y", "0deg");
    };

    art.addEventListener("pointermove", handlePointerMove);
    art.addEventListener("pointerleave", resetPointer);

    return () => {
      art.removeEventListener("pointermove", handlePointerMove);
      art.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  const toggleMusic = () => {
    const nextState = !musicEnabled;
    setMusicEnabled(nextState);

    musicFrame.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: nextState ? "unMute" : "mute",
        args: [],
      }),
      "*"
    );

    if (nextState) {
      musicFrame.current?.contentWindow?.postMessage(
        JSON.stringify({
          event: "command",
          func: "playVideo",
          args: [],
        }),
        "*"
      );
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;

        document.documentElement.style.setProperty(
          "--cursor-x",
          `${event.clientX}px`
        );

        document.documentElement.style.setProperty(
          "--cursor-y",
          `${event.clientY}px`
        );
      }}
    >
      <iframe
        ref={musicFrame}
        className="music-frame"
        title="Background music player"
        src="https://www.youtube.com/embed/yPmFZw1g6yA?enablejsapi=1&autoplay=1&mute=0&loop=1&playlist=yPmFZw1g6yA"
        allow="autoplay; encrypted-media"
      />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-symbol">S</span>
          <span>K. SANTHOSH</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#certifications" onClick={closeMenu}>Certifications</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-landscape">
          <video
            className="hero-waterfall-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=2200&q=85"
          >
            <source src="/waterfall.mp4" type="video/mp4" />
          </video>

          <div className="hero-shade" />
          <div className="hero-blue-haze" />
          <div className="hero-grain" />
          <div className="hero-light-beam" />
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="status-dot" />
              <span>AI & MACHINE LEARNING</span>
            </div>

            <h1 className="hero-name">
              <span className="name-main">{profile.name}</span>
              <span className="name-sub"> — AI & ML</span>
            </h1>

            <p className="hero-headline">
              Building my foundation in
              <br />
              <span>Artificial Intelligence.</span>
            </p>

            <p className="hero-description">
              {profile.role}
              <span className="hero-description-divider"> · </span>
              Computer Science · Software Development
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#about">
                Explore my work <ArrowUpRight />
              </a>

              <a
                className="button-text"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                View résumé <ArrowUpRight />
              </a>

              <a
                className="button-text"
                href={profile.resume}
                download="Santhosh_Resume.pdf"
              >
                Download résumé <ArrowDown />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <span />
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <span />
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noreferrer"
              >
                LeetCode
              </a>
            </div>
          </div>

          <div className="hero-art">
            <OrbitalMark />

            <div className="hero-art-caption">
              <span>01 / 06</span>
              <span>COMPUTE · EXPLORE · BUILD</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <a href="#about" className="scroll-indicator">
            <span className="scroll-icon">
              <ArrowDown />
            </span>
            <span>SCROLL TO EXPLORE</span>
          </a>

          <span className="hero-location">BASED IN INDIA</span>
        </div>

        <button
          className={`music-control ${musicEnabled ? "music-on" : ""}`}
          onClick={toggleMusic}
          aria-label={
            musicEnabled
              ? "Mute background music"
              : "Enable background music"
          }
        >
          <span className="music-bars">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>{musicEnabled ? "SOUND ON" : "ENABLE SOUND"}</span>
        </button>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="section-container">
          <SectionHeading
            eyebrow="01 — A LITTLE ABOUT ME"
            title="Grounded in fundamentals. Curious about what’s next."
            description="A student of computer science with a growing focus on artificial intelligence and the systems shaping tomorrow."
          />

          <div className="about-grid">
            <div className="about-main reveal">
              <span className="about-index">01 / INTRODUCTION</span>

              <h3>
                I’m interested in how thoughtful engineering can turn
                complex ideas into useful technology.
              </h3>

              <p>
                My journey began with computer science fundamentals and
                continues through my studies in Artificial Intelligence
                and Machine Learning. I enjoy understanding how software
                works, exploring how models learn from data, and building
                the technical foundation needed to solve meaningful
                problems.
              </p>

              <p>
                I value consistency, curiosity, and the discipline of
                learning something deeply before trying to build with it.
              </p>
            </div>

            <div className="about-side reveal">
              <div className="about-detail">
                <span className="detail-label">CURRENT FOCUS</span>
                <strong>AI & Machine Learning</strong>
                <span>Computer science · Data · Intelligent systems</span>
              </div>

              <div className="about-detail">
                <span className="detail-label">APPROACH</span>
                <strong>Learn. Understand. Build.</strong>
                <span>Strong fundamentals, thoughtful execution.</span>
              </div>

              <div className="about-detail">
                <span className="detail-label">BEYOND TECHNOLOGY</span>
                <strong>Cricket · Travel · Trekking</strong>
                <span>Nature, new perspectives, and the outdoors.</span>
              </div>

              <div className="about-detail">
                <span className="detail-label">INSPIRATION</span>
                <strong>Admiring Virat Kohli</strong>
                <span>Consistency, discipline, and commitment to improvement.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="expertise-section section-pad" id="expertise">
        <div className="section-container">
          <SectionHeading
            eyebrow="02 — AREAS OF EXPLORATION"
            title="A growing technical foundation."
            description="The technologies and concepts I’m learning, practising, and developing a deeper understanding of."
          />

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card reveal" key={skill.number}>
                <div className="skill-card-top">
                  <span className="skill-number">{skill.number}</span>
                  <span className="skill-arrow">
                    <ArrowUpRight />
                  </span>
                </div>

                <h3>{skill.title}</h3>
                <p>{skill.description}</p>

                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section-pad" id="projects">
        <div className="section-container">
          <SectionHeading
            eyebrow="03 — SELECTED WORK"
            title="Work in progress. Standards in place."
            description="A considered approach to building — with an emphasis on fundamentals, clarity, and useful outcomes."
          />

          <div className="project-feature reveal">
            <div className="project-visual">
              <div className="project-visual-grid" />

              <div className="project-visual-orbit">
                <span className="project-orbit-core">S</span>
                <i />
                <i />
              </div>

              <span className="project-visual-label">
                PERSONAL PORTFOLIO / 2026
              </span>
            </div>

            <div className="project-info">
              <span className="project-status">
                <i /> CURRENTLY DEVELOPING
              </span>

              <h3>Building a foundation for what comes next.</h3>

              <p>
                This portfolio is an evolving record of my learning,
                technical interests, and progress in computer science
                and artificial intelligence. More project work will be
                added as it is developed and documented.
              </p>

              <div className="project-stack">
                <span>Next.js</span>
                <span>React</span>
                <span>TypeScript</span>
                <span>CSS</span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Explore GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="education-section section-pad" id="education">
        <div className="section-container">
          <SectionHeading
            eyebrow="04 — EDUCATION"
            title="Learning, one stage at a time."
            description="An academic journey through computing, software, and the foundations of intelligent systems."
          />

          <div className="education-list">
            {education.map((item) => (
              <article className="education-item reveal" key={item.period}>
                <div className="education-period">
                  <span>{item.period}</span>
                  <span className="education-dot" />
                </div>

                <div className="education-content">
                  <span className="education-level">{item.level}</span>
                  <h3>{item.title}</h3>
                  <p>{item.institution}</p>
                  <span className="education-location">
                    {item.location}
                  </span>
                </div>

                <div className="education-result">{item.result}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="certifications-section section-pad"
        id="certifications"
      >
        <div className="section-container">
          <SectionHeading
            eyebrow="05 — CERTIFICATIONS"
            title="Learning beyond the classroom."
            description="Industry-oriented virtual experience and practical exposure to emerging technology domains."
          />

          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <a
                className="cert-card reveal"
                href={cert.href}
                target="_blank"
                rel="noreferrer"
                key={cert.title}
              >
                <div className="cert-top">
                  <span className="cert-number">0{index + 1}</span>
                  <span className="cert-icon">
                    <ArrowUpRight />
                  </span>
                </div>

                <span className="cert-issuer">{cert.issuer}</span>
                <h3>{cert.title}</h3>

                <div className="cert-bottom">
                  <span>{cert.date}</span>
                  <span>
                    View certificate <ArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="section-container">
          <SectionHeading
            eyebrow="06 — PRINCIPLES"
            title="How I approach the work."
            description="A few ideas that shape how I learn, think, and approach technology."
          />

          <div className="principles-grid">
            {principles.map((principle) => (
              <article
                className="principle-card reveal"
                key={principle.number}
              >
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-background" />
        <div className="contact-overlay" />

        <div className="contact-content section-container reveal">
          <span className="eyebrow">07 — GET IN TOUCH</span>

          <h2>
            Good things begin
            <br />
            with a conversation.
          </h2>

          <p>
            Interested in technology, AI, or exchanging ideas?
            I’d be glad to connect.
          </p>

          <a
            className="contact-email"
            href={`mailto:${profile.email}`}
          >
            {profile.email} <ArrowUpRight />
          </a>

          <div className="contact-links">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight />
            </a>
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
            >
              LeetCode <ArrowUpRight />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <ArrowUpRight />
            </a>
            <a
              href={profile.resume}
              download="Santhosh_Resume.pdf"
            >
              Download résumé <ArrowDown />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          K. SANTHOSH<span>.</span>
        </a>

        <span>Designed with intention. Built to evolve.</span>
        <span>© 2026 K. SANTHOSH</span>
      </footer>
    </main>
  );
}
