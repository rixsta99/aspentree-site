import React from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { DiagramButton, IconTile, Section, SectionHead, TechLogo, asset, pad } from "../components/ui";
import { Link } from "../router";
import {
  approach,
  capabilities,
  caseStudy,
  engagements,
  hero,
  incidentPractices,
  panther,
  proofPoints,
  technologyGroups,
} from "../content";

const Home = ({ onContact, onOpenDiagram }) => (
  <>
    <section className="at-hero" aria-labelledby="hero-title">
      <div className="at-wrap at-hero-grid">
        <div>
          <span className="at-eyebrow">{hero.eyebrow}</span>
          <h1 id="hero-title">{hero.title}</h1>
          <p className="at-lead">{hero.lead}</p>
          <div className="at-actions">
            <a className="at-btn at-btn-primary" href="#contact" onClick={onContact}>
              Get in touch
            </a>
            <a className="at-btn" href="#showcases">
              See the work <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <Link className="at-product-card" to="/panther">
          <img src={asset("panther-logo.png")} alt="Panther API" />
          <p>{panther.credit}</p>
          <span className="at-link">
            Explore Panther API <ArrowRight size={14} />
          </span>
        </Link>
      </div>
    </section>

    <Section id="capabilities" labelledBy="capabilities-title" soft>
      <SectionHead
        id="capabilities-title"
        eyebrow="Capabilities"
        title="Depth across every layer of the stack."
        lead="Aspen Tree designs and delivers secure, observable integration and cloud platforms for regulated enterprises, closing the gap between legacy complexity and cloud-native, AI-augmented delivery."
      />
      <div className="at-grid at-g4">
        {capabilities.map((c, i) => (
          <article className="at-card" key={c.title}>
            <div className="at-card-head">
              <IconTile icon={c.icon} />
              <span className="at-num">{pad(i)}</span>
            </div>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
          </article>
        ))}
      </div>
    </Section>

    <Section id="showcases" labelledBy="showcases-title">
      <SectionHead id="showcases-title" eyebrow="Selected showcases" title="Complex systems, delivered with confidence." />
      <div className="at-grid at-g3">
        {engagements.map((e, i) => (
          <article className="at-card" key={e.title}>
            <div className="at-card-head">
              <IconTile icon={e.icon} />
              <span className="at-num">{pad(i)}</span>
            </div>
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            {e.layers && (
              <ol>
                {e.layers.map((layer) => (
                  <li key={layer}>{layer}</li>
                ))}
              </ol>
            )}
            {(e.diagram || e.readMoreHref || e.link) && (
              <div className="at-card-foot">
                {e.diagram && (
                  <button type="button" className="at-link" onClick={() => onOpenDiagram(e.diagram)}>
                    View sequence diagram <ArrowRight size={14} />
                  </button>
                )}
                {e.readMoreHref && (
                  <a className="at-link" href={e.readMoreHref}>
                    Read the case study <ArrowRight size={14} />
                  </a>
                )}
                {e.link && (
                  <Link className="at-link" to={e.link.to}>
                    {e.link.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>

    <Section id="case-study" labelledBy="case-study-title" soft>
      <SectionHead id="case-study-title" eyebrow={caseStudy.eyebrow} title={caseStudy.headline} />
      <div className="at-case">
        <div className="at-case-list">
          <div className="at-card">
            <span className="at-eyebrow">Problem</span>
            <p>{caseStudy.problem}</p>
          </div>
          <div className="at-card">
            <span className="at-eyebrow">Tactical solution</span>
            <p>{caseStudy.solution}</p>
          </div>
          <div className="at-card is-impact">
            <span className="at-eyebrow">Measurable impact</span>
            <p>{caseStudy.impact}</p>
          </div>
        </div>
        <DiagramButton diagram={caseStudy.diagram} onOpen={onOpenDiagram} />
      </div>
    </Section>

    <Section id="panther" labelledBy="panther-title">
      <div className="at-panther-head">
        <img src={asset("panther-logo.png")} alt="" />
        <div>
          <span className="at-badge is-panther">{panther.credit}</span>
          <h2 id="panther-title">{panther.title}</h2>
          <p className="at-lead">{panther.lead}</p>
        </div>
      </div>
      <div className="at-grid at-g3">
        {panther.features.map((f) => (
          <div className="at-card" key={f.label}>
            <div className="at-card-head">
              <IconTile icon={f.icon} panther />
              <h4>{f.label}</h4>
            </div>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
      <div className="at-actions">
        <Link className="at-btn at-btn-panther" to="/panther">
          Explore Panther API <ArrowRight size={16} />
        </Link>
        <Link className="at-btn" to="/demos">
          See the demos and films <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
    <Section id="incidents" labelledBy="incident-title" soft>
      <SectionHead
        id="incident-title"
        eyebrow="Incident leadership"
        title="Triage that turns pressure into progress."
        lead="When volumes rise and systems are under pressure, the first job is to create clarity: rapid fault isolation, safe operational decisions, and communication that keeps technical and business stakeholders aligned."
      />
      <div className="at-grid at-g3">
        {incidentPractices.map((p) => (
          <div className="at-card" key={p.title}>
            <div className="at-card-head">
              <CircleCheck className="at-check" size={20} aria-hidden="true" />
              <h3 className="at-flush">{p.title}</h3>
            </div>
            <p>{p.detail}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="outcomes" labelledBy="proof-title">
      <SectionHead id="proof-title" eyebrow="Outcomes" title="Engineering with evidence behind it." />
      <div className="at-grid at-g3">
        {proofPoints.map((p) => (
          <div className="at-card" key={p.value}>
            <div className="at-stat">{p.value}</div>
            <span className="at-stat-label">{p.label}</span>
            <p>{p.detail}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="approach" labelledBy="approach-title" soft>
      <SectionHead id="approach-title" eyebrow="Approach" title="Modernise without losing the plot." />
      <div className="at-grid at-g4">
        {approach.map((a, i) => (
          <div className="at-card" key={a.title}>
            <span className="at-num">{pad(i)}</span>
            <h3 className="at-card-title is-spaced">{a.title}</h3>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="technology" labelledBy="technology-title">
      <SectionHead
        id="technology-title"
        eyebrow="Technology"
        title="A broad toolkit, applied with restraint."
        lead="From cloud-native backends and integration middleware to CI/CD automation, identity and security controls, and AI-assisted operations."
      />
      {technologyGroups.map((group) => (
        <div className="at-tech-group" key={group.title}>
          <h3 className="at-tech-title">{group.title}</h3>
          <div className="at-tech-list">
            {group.technologies.map(([name, logo, iconOnly]) => (
              <TechLogo key={name} name={name} logo={logo} iconOnly={iconOnly} />
            ))}
          </div>
        </div>
      ))}
    </Section>
  </>
);

export default Home;
