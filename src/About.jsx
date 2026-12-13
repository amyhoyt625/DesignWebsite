import Reveal from "./Reveal";
import {
  bio,
  education,
  experience,
  involvement,
  links,
  skills,
  studyAbroad,
} from "./profile";
import "./About.css";

function Block({ number, title, children }) {
  return (
    <section className="about-block">
      <Reveal className="about-block-label">
        <p className="eyebrow">{number}</p>
        <h2>{title}</h2>
      </Reveal>
      <div className="about-block-body">{children}</div>
    </section>
  );
}

function Entry({ dates, title, subtitle, children }) {
  return (
    <Reveal className="entry">
      <p className="entry-dates">{dates}</p>
      <div>
        <h3 className="entry-title">{title}</h3>
        {subtitle && <p className="entry-subtitle">{subtitle}</p>}
        {children}
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <div className="page about">
      <div className="container">
        {/* INTRO */}
        <header className="about-intro">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="page-title">Hi, I’m Amy.</h1>
            {bio.map((para, i) => (
              <p key={i} className="about-bio">{para}</p>
            ))}
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary about-resume">
              View resume <span className="arrow">↗</span>
            </a>
          </Reveal>
          <Reveal delay={120} className="about-photo">
            <img src="/home/headshot.jpg" alt="Amy Hoyt" />
          </Reveal>
        </header>

        {/* EXPERIENCE */}
        <Block number="01" title="Experience">
          {experience.map((job) => (
            <Entry
              key={job.org + job.role}
              dates={job.dates}
              title={job.role}
              subtitle={`${job.org} · ${job.location}`}
            >
              <ul className="entry-list">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </Block>

        {/* SKILLS */}
        <Block number="02" title="Skills">
          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 80} className="skill-group">
                <p className="eyebrow">{g.group}</p>
                <ul className="chip-list">
                  {g.items.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Block>

        {/* EDUCATION */}
        <Block number="03" title="Education">
          <Entry dates="B.S." title={education.school} subtitle={education.degree}>
            <p className="entry-note">{education.minors}</p>
          </Entry>
          {studyAbroad.map((s) => (
            <Entry key={s.name} dates={s.dates} title={s.name} subtitle="Study abroad">
              <ul className="entry-list">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </Block>

        {/* INVOLVEMENT */}
        <Block number="04" title="Involvement">
          {involvement.map((item) => (
            <Entry key={item.name} dates={item.dates} title={item.name}>
              {item.detail && <p className="entry-note">{item.detail}</p>}
              {item.roles?.map((r) => (
                <div key={r.title} className="entry-role">
                  <p>
                    <strong>{r.title}</strong> <span className="entry-role-dates">{r.dates}</span>
                  </p>
                  <p className="entry-note">{r.detail}</p>
                </div>
              ))}
            </Entry>
          ))}
        </Block>
      </div>
    </div>
  );
}
