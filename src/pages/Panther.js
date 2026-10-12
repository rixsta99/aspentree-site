import React from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { DiagramButton, IconTile, Section, SectionHead, asset, pad } from "../components/ui";
import StepMock from "../components/StepMock";
import { Figure } from "../components/diagrams/parts";
import VolumeTesterFlow from "../components/diagrams/VolumeTesterFlow";
import { comparison, governance, panther, pantherPage, securityLayers, volumeTester } from "../content";

// Panther API product page. Everything inside .is-panther picks up the Panther navy accent.
const Panther = ({ onContact, onOpenDiagram }) => (
  <div className="is-panther">
    <section className="at-hero" aria-labelledby="panther-hero-title">
      <div className="at-wrap at-hero-grid">
        <div>
          <span className="at-badge is-panther">{panther.credit}</span>
          <h1 id="panther-hero-title" className="at-hero-product">
            {panther.title}
          </h1>
          <p className="at-lead">{pantherPage.lead}</p>
          <div className="at-actions">
            <a className="at-btn at-btn-primary" href="#volume-tester">
              See the flagship module <ArrowRight size={16} />
            </a>
            <a className="at-btn" href="#contact" onClick={onContact}>
              Talk to Aspen Tree
            </a>
          </div>
        </div>
        <div className="at-product-card is-static">
          <img src={asset("panther-logo.png")} alt="Panther API logo" />
          <div className="at-stat-grid">
            {pantherPage.stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <nav className="at-subnav" aria-label="Panther API sections">
      <div className="at-wrap">
        {pantherPage.nav.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </div>
    </nav>

    <Section id="platform" labelledBy="platform-title" soft>
      <SectionHead
        id="platform-title"
        eyebrow="Platform"
        title="One operational surface for integration teams."
        lead="Live system state, AI assistants and engineering workflows that used to live in separate consoles, scripts and spreadsheets."
      />
      <div className="at-grid at-g3">
        {panther.features.map((f) => (
          <div className="at-card" key={f.label}>
            <div className="at-card-head">
              <IconTile icon={f.icon} />
              <h4>{f.label}</h4>
            </div>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
      <div className="at-grid at-g2 at-mt">
        {panther.diagrams
          .filter((d) => d.id !== "agentic-patterns")
          .map((d) => (
            <DiagramButton key={d.id} diagram={d} onOpen={onOpenDiagram} />
          ))}
      </div>
    </Section>

    <Section id="agentic-ai" labelledBy="agentic-title">
      <SectionHead
        id="agentic-title"
        eyebrow="Agentic AI"
        title="Three agent patterns, chosen per problem."
        lead="Latency, statefulness and deployment constraints decide the architecture, not fashion."
      />
      <div className="at-case">
        <div className="at-case-list">
          {panther.patterns.map((p, i) => (
            <div className="at-card" key={p.title}>
              <div className="at-card-head">
                <IconTile icon={p.icon} />
                <span className="at-num">{pad(i)}</span>
              </div>
              <h4 className="at-card-title">{p.title}</h4>
              <p>{p.detail}</p>
            </div>
          ))}
        </div>
        <DiagramButton diagram={panther.diagrams.find((d) => d.id === "agentic-patterns")} onOpen={onOpenDiagram} />
      </div>
    </Section>

    <Section id="volume-tester" labelledBy="volume-title" soft>
      <SectionHead id="volume-title" eyebrow={volumeTester.eyebrow} title={volumeTester.title} lead={volumeTester.lead} />
      <div className="at-grid at-g4">
        {volumeTester.highlights.map((h) => (
          <div className="at-card" key={h.label}>
            <div className="at-stat">{h.value}</div>
            <p className="at-mt-sm">{h.label}</p>
          </div>
        ))}
      </div>

      <h3 className="at-sub">Why it was built</h3>
      <div className="at-grid at-g4">
        {volumeTester.origin.map((o, i) => (
          <div className="at-card" key={o.title}>
            <span className="at-num">{pad(i)}</span>
            <h4 className="at-card-title is-spaced">{o.title}</h4>
            <p>{o.detail}</p>
          </div>
        ))}
      </div>

      <h3 className="at-sub">One flow from the browser to the ledger</h3>
      <Figure caption={volumeTester.flowCaption}>
        <VolumeTesterFlow />
      </Figure>

      <h3 className="at-sub">Five steps, no scripting</h3>
      <p className="at-muted">Testers sign in and move top to bottom. Each step unlocks the next and streams progress live.</p>
      <ol className="at-steps">
        {volumeTester.steps.map((s, i) => (
          <li className="at-step" key={s.title}>
            <div>
              <span className="at-eyebrow">Step {i + 1}</span>
              <h4 className="at-step-title">{s.title}</h4>
              <p className="at-muted">{s.detail}</p>
              <ul className="at-ticks">
                {s.points.map((pt) => (
                  <li key={pt}>
                    <CircleCheck size={15} aria-hidden="true" /> {pt}
                  </li>
                ))}
              </ul>
            </div>
            <StepMock kind={s.mock} />
          </li>
        ))}
      </ol>

      <h3 className="at-sub">Tracking on two connected surfaces</h3>
      <p className="at-muted">The UI shows what was sent; the observability platform shows what happened downstream. The conversation ID ties them together.</p>
      <div className="at-grid at-g4">
        {volumeTester.tracking.map((t) => (
          <div className="at-card" key={t.title}>
            <h4 className="at-card-title">{t.title}</h4>
            <p>{t.detail}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="security" labelledBy="security-title">
      <SectionHead
        id="security-title"
        eyebrow="Security and governance"
        title="Audit, privacy and control by default."
        lead="A seven-layer model for production AI agents, and governance built into every workflow rather than bolted on."
      />
      <ol className="at-layers">
        {securityLayers.map((l, i) => (
          <li key={l.title}>
            <span className="at-layer-n">{i + 1}</span>
            <div>
              <h4>{l.title}</h4>
              <p>{l.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="at-grid at-g3 at-mt">
        {governance.map((g) => (
          <div className="at-card" key={g.title}>
            <h4 className="at-card-title">{g.title}</h4>
            <p>{g.detail}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section id="build-vs-buy" labelledBy="compare-title" soft>
      <SectionHead id="compare-title" eyebrow="Why build" title="Why not just buy an enterprise load-testing tool?" lead={comparison.intro} />
      <div className="at-table-wrap">
        <table className="at-table">
          <thead>
            <tr>
              <th scope="col">Capability</th>
              <th scope="col">Typical enterprise load tool</th>
              <th scope="col">Panther Volume Tester</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(([cap, them, us]) => (
              <tr key={cap}>
                <th scope="row">{cap}</th>
                <td>{them}</td>
                <td className="is-us">{us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>

    <Section id="panther-contact" labelledBy="panther-contact-title">
      <div className="at-cta">
        <div>
          <h2 id="panther-contact-title">Want a platform like this for your teams?</h2>
          <p className="at-lead">Aspen Tree designs and builds internal platforms, agentic AI and integration tooling for regulated enterprises.</p>
        </div>
        <a className="at-btn at-btn-primary" href="#contact" onClick={onContact}>
          Get in touch
        </a>
      </div>
    </Section>
  </div>
);

export default Panther;
