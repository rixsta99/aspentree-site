import React from "react";
import { ArrowRight, AudioLines, Bot, Clapperboard, ExternalLink, Film, House, Mic, Presentation, ShieldCheck, Sparkles } from "lucide-react";
import { IconTile, Section, SectionHead, asset } from "../components/ui";
import VideoPlayer from "../components/VideoPlayer";
import { demoSkills, demos, demosPage } from "../content";

const ICONS = { AudioLines, Bot, Clapperboard, Film, House, Mic, Presentation, ShieldCheck, Sparkles };

// Demos and lab page: a 2x2 grid of video cards. Skills, notes and the "More info" page (MFT Builder and
// Chooka Home only) sit in a collapsed Details dropdown under each video.
const Demos = ({ onContact }) => (
  <>
    <section className="at-hero" aria-labelledby="demos-hero-title">
      <div className="at-wrap">
        <span className="at-eyebrow">{demosPage.eyebrow}</span>
        <h1 id="demos-hero-title">{demosPage.title}</h1>
        <p className="at-lead at-demo-lead">{demosPage.lead}</p>
        <div className="at-actions">
          <a className="at-btn at-btn-primary" href="#demo-list">
            Browse the demos <ArrowRight size={16} />
          </a>
          <a className="at-btn" href="#contact" onClick={onContact}>
            Talk to Aspen Tree
          </a>
        </div>
      </div>
    </section>

    <Section id="demo-list" labelledBy="demo-list-title" soft>
      <SectionHead
        id="demo-list-title"
        eyebrow="Products, films and lab"
        title="Four pieces of work to watch."
        lead="Turn the sound on for the narration. Open Details under a video for the skills it shows and, where there is one, a More info page."
      />
      <div className="at-demo-grid">
        {demos.map((d) => (
          <article className="at-card at-demo" key={d.title}>
            <div className="at-demo-top">
              <IconTile icon={ICONS[d.icon]} />
              <div>
                <h3>{d.title}</h3>
                <span className="at-demo-format">{d.format}</span>
              </div>
              <span className="at-badge">{d.kind}</span>
            </div>
            <VideoPlayer videos={d.videos || []} title={d.title} />
            <p>{d.description}</p>
            <details className="at-demo-more">
              <summary>Details</summary>
              <ul className="at-demo-skills" aria-label="Skills shown">
                {d.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="at-demo-note">{d.note}</p>
              {d.href && (
                <a className="at-btn at-demo-open" href={asset(d.href)} target="_blank" rel="noopener noreferrer">
                  More info <ExternalLink size={15} />
                </a>
              )}
            </details>
          </article>
        ))}
      </div>
    </Section>

    <Section id="demo-skills" labelledBy="demo-skills-title">
      <SectionHead
        id="demo-skills-title"
        eyebrow="What these projects proved"
        title="Skills we bring to the next engagement."
        lead="Every demo here started as real delivery work or a working lab. These are the capabilities they built and tested."
      />
      <div className="at-grid at-g3">
        {demoSkills.map((s) => (
          <div className="at-card" key={s.title}>
            <div className="at-card-head">
              <IconTile icon={ICONS[s.icon]} />
              <h4>{s.title}</h4>
            </div>
            <p>{s.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  </>
);

export default Demos;
