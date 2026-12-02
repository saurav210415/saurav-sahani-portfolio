import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ACTIVITIES,
  CORE_FUNDAMENTALS,
  EXPERIENCES,
  HANDS_ON_SKILLS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
} from './data/resume';

function buildPlainTextResume(): string {
  const lines = [
    `${PROFILE.name.toUpperCase()} — ${PROFILE.role}`,
    `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone} | ${PROFILE.linkedinUrl}`,
    '',
    'PROFILE',
    ...PROFILE.summaryParagraphs,
    '',
    'EXPERIENCE (Standard Chartered Bank GBS Bengaluru | Apprentice - Technology: July 2025 – July 2026)',
    ...EXPERIENCES.flatMap((exp) => [
      `${exp.team} | ${exp.role}`,
      ...exp.highlights.map((item) => `- ${item.label}: ${item.detail}`),
      '',
    ]),
    'SELECTED PROJECT & CASE STUDIES',
    ...PROJECTS.flatMap((proj) => [
      `${proj.code}: ${proj.title} (${proj.organization})`,
      `Outcome: ${proj.outcomeSummary}`,
      `Tools: ${proj.tools.join(', ')}`,
      '',
    ]),
    'EDUCATION',
    `${PROFILE.education.institution} — ${PROFILE.education.degree} | CGPA: ${PROFILE.education.cgpa} (${PROFILE.education.period})`,
    '',
    'PUBLICATIONS',
    ...PUBLICATIONS.map((pub) => `- ${pub.title} (${pub.venue}, ${pub.date}) | ${pub.doiUrl}`),
  ];

  return lines.join('\n');
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('all');
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [cvStatus, setCvStatus] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [composeNotice, setComposeNotice] = useState('');

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const visibleCases =
    selectedCaseId === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.id === selectedCaseId);

  function scrollCarouselToIndex(index: number) {
    const bounded = Math.max(0, Math.min(PROJECTS.length - 1, index));
    setActiveSlide(bounded);
    const viewport = carouselRef.current;
    if (!viewport) return;

    viewport.scrollLeft = bounded * viewport.clientWidth;
  }

  function handleSelectAllCases(targetIndex = 0) {
    setSelectedCaseId('all');
    requestAnimationFrame(() => {
      scrollCarouselToIndex(targetIndex);
    });
  }

  function handleSelectCaseAndJump(projectId: string) {
    const idx = PROJECTS.findIndex((project) => project.id === projectId);
    setMobileMenuOpen(false);
    handleSelectAllCases(idx >= 0 ? idx : 0);
  }

  function handleCarouselScroll() {
    const viewport = carouselRef.current;
    if (!viewport || viewport.clientWidth === 0) return;
    const nextIndex = Math.round(viewport.scrollLeft / viewport.clientWidth);
    if (nextIndex !== activeSlide && nextIndex >= 0 && nextIndex < PROJECTS.length) {
      setActiveSlide(nextIndex);
    }
  }

  function handleCarouselKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollCarouselToIndex(activeSlide + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollCarouselToIndex(activeSlide - 1);
    }
  }

  async function handleCopyPlainTextCv() {
    const plainText = buildPlainTextResume();
    try {
      await navigator.clipboard.writeText(plainText);
      setCvStatus('Plain-text resume copied to clipboard.');
    } catch {
      setCvStatus('Clipboard unavailable in this browser. Use Download Resume (PDF) instead.');
    }
  }

  function handleEmailCompose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = senderName.trim() || 'Hiring Team';
    const trimmedReply = senderEmail.trim() || 'Not provided';
    const trimmedBody =
      inquiryMessage.trim() || 'Hello Saurav, reaching out regarding your portfolio.';

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `From: ${trimmedName}\nReply-To: ${trimmedReply}\n\n${trimmedBody}`
    );

    setComposeNotice(
      `Opened your mail client with a pre-filled email to ${PROFILE.email}.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="page-frame">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* 1. HEADER */}
      <header className="site-header">
        <div className="header-bar">
          <a href="#top" className="header-brand flush-focus">
            {PROFILE.wordmark}
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#work" className="nav-cell flush-focus">
              [01] Selected Work
            </a>
            <a href="#experience" className="nav-cell flush-focus">
              [02] Experience
            </a>
            <a href="#about" className="nav-cell flush-focus">
              [03] About &amp; Technical Matrix
            </a>
            <a href="#hiring" className="nav-cell flush-focus">
              [04] Hiring Essentials and Resume
            </a>
            <a href="#contact" className="nav-cell flush-focus">
              [05] Contact
            </a>
          </nav>

          <div className="header-spacer" aria-hidden="true" />

          <a href={`mailto:${PROFILE.email}`} className="header-cta flush-focus">
            &rarr; Email Saurav
          </a>

          <button
            type="button"
            className="mobile-menu-btn flush-focus"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? 'CLOSE [X]' : 'MENU [=]'}
          </button>
        </div>

        <nav
          id="mobile-navigation-drawer"
          className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
          aria-label="Mobile navigation"
          hidden={!mobileMenuOpen}
        >
          <a
            href="#work"
            className="mobile-drawer-link flush-focus"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>[01] Selected Work</span>
            <span>&darr;</span>
          </a>
          <a
            href="#experience"
            className="mobile-drawer-link flush-focus"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>[02] Experience</span>
            <span>&darr;</span>
          </a>
          <a
            href="#about"
            className="mobile-drawer-link flush-focus"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>[03] About &amp; Technical Matrix</span>
            <span>&darr;</span>
          </a>
          <a
            href="#hiring"
            className="mobile-drawer-link flush-focus"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>[04] Hiring Essentials and Resume</span>
            <span>&darr;</span>
          </a>
          <a
            href="#contact"
            className="mobile-drawer-link flush-focus"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>[05] Contact</span>
            <span>&rarr;</span>
          </a>
        </nav>
      </header>

      <main id="main-content">
        {/* 2. HERO */}
        <section id="top" className="hero-grid" aria-labelledby="hero-heading">
          <div className="hero-main">
            <div>
              <div className="eyebrow">
                <span className="status-square" aria-hidden="true" />
                <span>{PROFILE.heroEyebrow}</span>
              </div>

              <h1 id="hero-heading" className="hero-title">
                SAURAV SAHANI.
                <br />
                FULL STACK &amp;
                <br />
                <span className="hero-highlight">DEVOPS</span> ENGINEER.
              </h1>

              <p className="hero-lead">{PROFILE.heroValueProp}</p>

              <div className="hero-actions">
                <a href="#work" className="btn-primary">
                  Selected Work &rarr;
                </a>
                <a href="#experience" className="btn-secondary">
                  Past Experience &darr;
                </a>
              </div>
            </div>

            <p className="hero-footnote">{PROFILE.heroFootnote}</p>
          </div>

          <aside className="hero-kpis" aria-label="Past experience summary">
            {PROFILE.heroExperienceCards.map((card) => (
              <div key={card.eyebrow} className={`kpi-cell ${card.accent ? 'is-accent' : ''}`}>
                <span className="kpi-label">{card.eyebrow}</span>
                <div>
                  <h2 className="hero-exp-title">{card.title}</h2>
                  <p className="hero-exp-summary">{card.summary}</p>
                </div>
                <span className="kpi-sublabel">{card.stack}</span>
              </div>
            ))}
          </aside>
        </section>

        {/* 3. SELECTED WORK CARDS */}
        <section id="work" className="section-band" aria-labelledby="work-heading">
          <div className="section-header-strip">
            <h2 id="work-heading" className="section-heading">
              [01] Selected Work
            </h2>
            <span className="section-meta">
              5 ENGINEERING PROJECTS &amp; CASE STUDIES
            </span>
          </div>

          <div className="work-grid">
            {PROJECTS.map((project) => (
              <article key={project.id} className="work-card">
                <div>
                  <div className="work-card-top">
                    <span className="tag-solid">{project.code}</span>
                    <span className="tag-accent">{project.timeframe}</span>
                  </div>

                  <p className="work-context">{project.contextType}</p>
                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-role">
                    <strong>Role:</strong> {project.role}
                  </p>
                  <p className="work-outcome">
                    <strong>Outcome:</strong> {project.outcomeSummary}
                  </p>

                  <ul className="chip-list" aria-label={`${project.title} tools`}>
                    {project.tools.slice(0, 4).map((tool) => (
                      <li key={tool} className="chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#cases"
                  className="card-link"
                  onClick={() => handleSelectCaseAndJump(project.id)}
                >
                  <span>Inspect Case Detail</span>
                  <span>&darr;</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 4. DEDICATED PROJECT CASE DETAIL SECTIONS */}
        <section id="cases" className="section-band" aria-labelledby="cases-heading">
          <div className="section-header-strip">
            <h2 id="cases-heading" className="section-heading">
              [01B] Project Case Dossiers
            </h2>
            <span className="section-meta">
              CONTEXT · PROBLEM · CONTRIBUTION · TOOLS · CONSTRAINTS · LEARNING
            </span>
          </div>

          <div className="case-toolbar" role="group" aria-label="Filter project case studies">
            <button
              type="button"
              className="case-tab flush-focus"
              aria-pressed={selectedCaseId === 'all'}
              onClick={() => handleSelectAllCases(activeSlide)}
            >
              All Cases ({PROJECTS.length})
            </button>
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className="case-tab flush-focus"
                aria-pressed={selectedCaseId === project.id}
                onClick={() => setSelectedCaseId(project.id)}
              >
                {project.code}: {project.title}
              </button>
            ))}
          </div>

          <div
            ref={selectedCaseId === 'all' ? carouselRef : undefined}
            className={selectedCaseId === 'all' ? 'cases-viewport' : undefined}
            tabIndex={selectedCaseId === 'all' ? 0 : undefined}
            role={selectedCaseId === 'all' ? 'region' : undefined}
            aria-roledescription={selectedCaseId === 'all' ? 'carousel' : undefined}
            aria-label={selectedCaseId === 'all' ? 'Swipeable project case dossiers' : undefined}
            onScroll={selectedCaseId === 'all' ? handleCarouselScroll : undefined}
            onKeyDown={selectedCaseId === 'all' ? handleCarouselKeyDown : undefined}
          >
            {visibleCases.map((project) => (
              <article
                key={project.id}
                id={`case-${project.id}`}
                className={`case-article ${selectedCaseId === 'all' ? 'is-slide' : ''}`}
                aria-labelledby={`case-title-${project.id}`}
              >
                <div className="case-layout">
                  <div className="case-copy">
                    <header className="case-header">
                      <span className="tag-solid">{project.code}</span>
                      <h3 id={`case-title-${project.id}`} className="case-title">
                        {project.title}
                      </h3>
                      <p className="case-submeta">
                        {project.contextType} · {project.organization}
                      </p>
                    </header>

                    <dl className="case-dl">
                      <div>
                        <dt className="case-block-label">Context &amp; Role</dt>
                        <dd className="case-block-text">
                          {project.organization} · {project.timeframe} — {project.role}
                        </dd>
                      </div>

                      <div>
                        <dt className="case-block-label">Problem</dt>
                        <dd className="case-block-text">{project.problem}</dd>
                      </div>

                      <div>
                        <dt className="case-block-label">Contribution</dt>
                        <dd className="case-block-text">
                          <ul className="case-bullets">
                            {project.contribution.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>

                      <div>
                        <dt className="case-block-label">Tools &amp; Stack</dt>
                        <dd className="case-block-text">
                          <ul className="chip-list" aria-label={`${project.title} stack`}>
                            {project.tools.map((tool) => (
                              <li key={tool} className="chip">
                                {tool}
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>

                      <div>
                        <dt className="case-block-label">Constraints</dt>
                        <dd className="case-block-text">{project.constraints}</dd>
                      </div>

                      <div>
                        <dt className="case-block-label">Learning &amp; Outcome</dt>
                        <dd className="case-block-text">
                          {project.learning} {project.outcomeSummary}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="case-media">
                    <figure style={{ margin: 0 }}>
                      <div className="diagram-frame">
                        <img
                          src={project.diagramSrc}
                          alt={project.diagramAlt}
                          width={640}
                          height={300}
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="evidence-note">{project.evidenceNote}</figcaption>
                    </figure>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {selectedCaseId === 'all' ? (
            <div className="carousel-controls" aria-label="Case dossier carousel navigation">
              <button
                type="button"
                className="carousel-arrow flush-focus"
                disabled={activeSlide === 0}
                onClick={() => scrollCarouselToIndex(activeSlide - 1)}
                aria-label="Previous project case"
              >
                &larr; Prev
              </button>

              <div className="carousel-status" aria-live="polite">
                <span>
                  SLIDE 0{activeSlide + 1} / 0{PROJECTS.length} · SWIPE OR ARROWS
                </span>
                <div className="carousel-dots" role="group" aria-label="Jump to case slide">
                  {PROJECTS.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      className="carousel-dot flush-focus"
                      aria-label={`Show ${project.code}: ${project.title}`}
                      aria-current={activeSlide === index ? 'true' : undefined}
                      onClick={() => scrollCarouselToIndex(index)}
                    >
                      0{index + 1}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="carousel-arrow flush-focus"
                disabled={activeSlide === PROJECTS.length - 1}
                onClick={() => scrollCarouselToIndex(activeSlide + 1)}
                aria-label="Next project case"
              >
                Next &rarr;
              </button>
            </div>
          ) : null}
        </section>

        {/* 5. EXPERIENCE */}
        <section id="experience" className="section-band" aria-labelledby="experience-heading">
          <div className="section-header-strip">
            <h2 id="experience-heading" className="section-heading">
              [02] Experience
            </h2>
            <span className="section-meta">
              STANDARD CHARTERED BANK GBS BENGALURU · APPRENTICE - TECHNOLOGY (JULY 2025 – JULY 2026)
            </span>
          </div>

          <div className="exp-grid">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="exp-card">
                <span className="tag-solid">{exp.code}</span>
                <h3 className="exp-title">{exp.team}</h3>
                <p className="exp-org">
                  {exp.company} — {exp.role}
                </p>
                <p className="exp-duration">{exp.duration}</p>

                <ul className="exp-list">
                  {exp.highlights.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}</strong>
                      <span>{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 7. ABOUT & SKILLS */}
        <section id="about" className="section-band" aria-labelledby="about-heading">
          <div className="section-header-strip">
            <h2 id="about-heading" className="section-heading">
              [03] About &amp; Technical Matrix
            </h2>
            <span className="section-meta">
              BACKGROUND, WORKING APPROACH &amp; TECHNICAL SKILLS
            </span>
          </div>

          <div className="about-grid">
            <div className="about-bio">
              <h3 className="sub-heading">Background &amp; Working Approach</h3>
              {PROFILE.summaryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="credential-box">
                <h4 className="case-block-label">Academic &amp; Role Credentials</h4>
                <ul className="case-bullets">
                  <li>
                    {PROFILE.education.degree} — {PROFILE.education.institution} (CGPA:{' '}
                    {PROFILE.education.cgpa}, {PROFILE.education.period})
                  </li>
                  <li>
                    Apprentice - Technology (1 Year: July 2025 – July 2026) — Standard Chartered
                    Bank GBS Bengaluru
                  </li>
                  <li>2 Peer-Reviewed / Indexed Review Papers (IEEE ICAIT 2024 &amp; IJRASET 2024)</li>
                </ul>
              </div>

              <div className="about-subsection">
                <h3 className="sub-heading">Publications</h3>
                <div className="boxed-stack">
                  {PUBLICATIONS.map((pub) => (
                    <article key={pub.id} className="pub-item">
                      <h4 className="pub-title">{pub.title}</h4>
                      <p className="pub-meta">
                        {pub.venue} · {pub.date}
                      </p>
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-link"
                      >
                        DOI: {pub.doiLabel} &rarr;
                      </a>
                    </article>
                  ))}
                </div>
              </div>

              <div className="about-subsection">
                <h3 className="sub-heading">Additional Activities</h3>
                <div className="boxed-stack">
                  {ACTIVITIES.map((act) => (
                    <article key={act.id} className="pub-item">
                      <h4 className="pub-title">{act.title}</h4>
                      <p className="pub-meta">{act.organizer}</p>
                      <p className="case-block-text">{act.detail}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="skills-matrix">
              <div className="skills-tier">
                <h3 className="sub-heading">Hands-on Experience (Standard Chartered Bank)</h3>
                <div className="boxed-stack">
                  {HANDS_ON_SKILLS.map((group) => (
                    <div key={group.category} className="skill-group">
                      <h4 className="skill-cat">{group.category}</h4>
                      <ul className="chip-list">
                        {group.items.map((item) => (
                          <li key={item} className="chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="skills-tier">
                <h3 className="sub-heading">Core Knowledge &amp; Fundamentals</h3>
                <div className="boxed-stack">
                  {CORE_FUNDAMENTALS.map((group) => (
                    <div key={group.category} className="skill-group">
                      <h4 className="skill-cat">{group.category}</h4>
                      <ul className="chip-list">
                        {group.items.map((item) => (
                          <li key={item} className="chip">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. HIRING ESSENTIALS */}
        <section id="hiring" className="section-band" aria-labelledby="hiring-heading">
          <div className="section-header-strip">
            <h2 id="hiring-heading" className="section-heading">
              [04] Hiring Essentials and Resume
            </h2>
            <span className="section-meta">
              TARGET ROLES · LOCATION · ACCESSIBLE CV SUMMARY
            </span>
          </div>

          <div className="hiring-grid">
            <div className="hiring-panel">
              <h3 className="sub-heading">Role Interests &amp; Location</h3>
              <dl className="case-dl">
                <div className="info-box">
                  <dt className="case-block-label">Audience &amp; Role Focus</dt>
                  <dd className="case-block-text">{PROFILE.hiringEssentials.audienceFocus}</dd>
                </div>

                <div className="info-box">
                  <dt className="case-block-label">Technical Interests</dt>
                  <dd className="case-block-text">
                    <ul className="case-bullets">
                      {PROFILE.hiringEssentials.interests.map((interest) => (
                        <li key={interest}>{interest}</li>
                      ))}
                    </ul>
                  </dd>
                </div>

                <div className="info-box">
                  <dt className="case-block-label">Location &amp; Remote Status</dt>
                  <dd className="case-block-text">{PROFILE.hiringEssentials.locationPreference}</dd>
                </div>
              </dl>
            </div>

            <div className="cv-panel">
              <div>
                <h3 className="sub-heading">Accessible CV &amp; Resume PDF</h3>
                <p className="case-block-text">
                  Download or open the resume PDF directly, or copy the structured plain-text
                  version for quick ATS/recruiter reference.
                </p>
              </div>

              <div>
                <div className="cv-actions">
                  {/* Replace public/Saurav_Sahani_Resume.pdf locally to update the hosted resume file */}
                  <a
                    href="./Saurav_Sahani_Resume_Dec.pdf"
                    download="Saurav_Sahani_Resume.pdf"
                    className="btn-primary"
                  >
                    Download Resume (PDF) &darr;
                  </a>
                  <a
                    href="./Saurav_Sahani_Resume_Dec.pdf"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-secondary"
                  >
                    Open Resume PDF &rarr;
                  </a>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleCopyPlainTextCv}
                  >
                    Copy Plain-Text CV
                  </button>
                </div>

                <div role="status" aria-live="polite">
                  {cvStatus ? <p className="status-banner">{cvStatus}</p> : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CONTACT */}
        <section id="contact" className="section-band" aria-labelledby="contact-heading">
          <div className="section-header-strip">
            <h2 id="contact-heading" className="section-heading">
              [05] Contact
            </h2>
            <span className="section-meta">
              PUBLIC PROFESSIONAL CHANNELS · DIRECT EMAIL PRIMARY ACTION
            </span>
          </div>

          <div className="contact-grid">
            <div className="contact-primary">
              <div>
                <h3 className="contact-headline">
                  Direct Contact For Engineering &amp; DevOps Opportunities
                </h3>
                <p className="case-block-text">{PROFILE.hiringEssentials.responseExpectation}</p>

                <div style={{ marginTop: '24px' }}>
                  <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                    Send Email to {PROFILE.email} &rarr;
                  </a>
                </div>
              </div>

              <div className="contact-links">
                <div className="contact-link-box">
                  <span className="case-block-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="inline-link">
                    {PROFILE.email}
                  </a>
                </div>
                <div className="contact-link-box">
                  <span className="case-block-label">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-link"
                  >
                    {PROFILE.linkedinDisplay}
                  </a>
                </div>
                <div className="contact-link-box">
                  <span className="case-block-label">Phone</span>
                  <span>{PROFILE.phone}</span>
                </div>
                <div className="contact-link-box">
                  <span className="case-block-label">Location</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="composer-form-panel">
              <span className="composer-badge">
                EMAIL COMPOSER — OPENS YOUR MAIL CLIENT TO SEND
              </span>

              <form className="form-grid" onSubmit={handleEmailCompose}>
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Your Name / Team
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    placeholder="e.g., Engineering Hiring Team"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Your Return Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="field-input"
                    placeholder="name@company.com"
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message Draft
                  </label>
                  <textarea
                    id="contact-message"
                    className="field-textarea"
                    placeholder="Role details, interview schedule, or technical discussion..."
                    value={inquiryMessage}
                    onChange={(event) => setInquiryMessage(event.target.value)}
                  />
                </div>

                <div>
                  <button type="submit" className="btn-secondary">
                    Compose &amp; Send Email &rarr;
                  </button>
                </div>

                <div role="status" aria-live="polite">
                  {composeNotice ? <p className="status-banner">{composeNotice}</p> : null}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>
          {PROFILE.name} · {PROFILE.location}
        </span>
        <span>{PROFILE.role} · Portfolio</span>
      </footer>
    </div>
  );
}

export default App;
