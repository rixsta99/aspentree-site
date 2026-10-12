import React from "react";
import { ArrowRight } from "lucide-react";
import { DIAGRAMS } from "./diagrams";

export const asset = (path) => `${process.env.PUBLIC_URL}/${path}`;

export const pad = (i) => String(i + 1).padStart(2, "0");

export const IconTile = ({ icon: Icon, panther = false }) => (
  <span className={`at-icon-tile${panther ? " is-panther" : ""}`} aria-hidden="true">
    <Icon size={20} strokeWidth={1.8} />
  </span>
);

export const SectionHead = ({ eyebrow, title, lead, id, center = false }) => (
  <div className={`at-section-head${center ? " is-center" : ""}`}>
    {eyebrow && <span className="at-eyebrow">{eyebrow}</span>}
    <h2 id={id}>{title}</h2>
    {lead && <p className="at-lead">{lead}</p>}
  </div>
);

export const Section = ({ id, labelledBy, soft = false, children }) => (
  <section id={id} aria-labelledby={labelledBy} className={`at-section${soft ? " is-soft" : ""}`}>
    <div className="at-wrap">{children}</div>
  </section>
);

// Card-sized button that opens a diagram in the viewer.
export const DiagramButton = ({ diagram, onOpen }) => {
  const Thumb = DIAGRAMS[diagram.id];
  return (
    <button type="button" className="at-figure-btn" onClick={() => onOpen(diagram)}>
      <span className="at-figure-thumb">
        <Thumb thumb />
      </span>
      <div className="at-figure-body">
        <h4>{diagram.title}</h4>
        <p>{diagram.blurb}</p>
        <span className="at-link">
          View diagram <ArrowRight size={14} />
        </span>
      </div>
    </button>
  );
};

// [name, logo, iconOnly] from content.technologyGroups.
export const TechLogo = ({ name, logo, iconOnly }) => {
  const src = !logo ? null : logo.includes(".") ? asset(`logos/${logo}`) : `https://cdn.simpleicons.org/${logo}/1f2933`;

  if (!src) {
    return (
      <div className="at-tech is-text">
        <span className="at-tech-name">{name}</span>
      </div>
    );
  }

  return (
    <div className="at-tech" title={name}>
      <img
        src={src}
        alt={iconOnly ? name : ""}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.hidden = true;
          e.currentTarget.parentElement.classList.add("is-text");
          const label = e.currentTarget.nextElementSibling;
          if (label) label.hidden = false;
        }}
      />
      <span className="at-tech-name" hidden={iconOnly}>
        {name}
      </span>
    </div>
  );
};
