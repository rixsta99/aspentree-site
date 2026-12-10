import React, { useCallback, useEffect, useState } from "react";
import "./aspen.css";
import "./panther.css";
import ContactModal from "./components/ContactModal";
import Modal from "./components/Modal";
import { asset } from "./components/ui";
import { DIAGRAMS } from "./components/diagrams";
import Home from "./pages/Home";
import Panther from "./pages/Panther";
import Demos from "./pages/Demos";
import { Link, usePath } from "./router";

const TITLES = {
  "/": "Aspen Tree | Integration Architecture",
  "/panther": "Panther API | Aspen Tree",
  "/demos": "Demos and lab | Aspen Tree",
};

const App = () => {
  const year = new Date().getFullYear();
  const path = usePath();
  const isPanther = path === "/panther";
  const isDemos = path === "/demos";
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [openDiagram, setOpenDiagram] = useState(null);
  const closeContact = useCallback(() => setIsContactOpen(false), []);
  const closeDiagram = useCallback(() => setOpenDiagram(null), []);

  useEffect(() => {
    document.title = TITLES[path] || TITLES["/"];
  }, [path]);

  // On a full page load (e.g. /#capabilities from another page) the browser looks for the
  // anchor before React has rendered it, so jump to it once the page is on screen.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  const openContact = (e) => {
    e.preventDefault();
    setIsContactOpen(true);
  };

  // Home-page anchors work from any page.
  const home = (hash) => (isPanther || isDemos ? `/#${hash}` : `#${hash}`);
  const Page = isPanther ? Panther : isDemos ? Demos : Home;

  return (
    <>
      <header className="at-header">
        <div className="at-wrap at-header-in">
          <Link className="at-brand" to="/" aria-label="Aspen Tree home">
            <img className="at-brand-mark" src={asset("logo-mark.png")} alt="" />
            <img className="at-brand-word" src={asset("logo-wordmark.png")} alt="Aspen Tree" />
          </Link>
          <nav className="at-nav" aria-label="Site">
            <a href={home("capabilities")}>Capabilities</a>
            <a href={home("showcases")}>Showcases</a>
            <Link to="/panther" aria-current={isPanther ? "page" : undefined}>
              Panther API
            </Link>
            <Link to="/demos" aria-current={isDemos ? "page" : undefined}>
              Demos
            </Link>
            <a href={home("approach")}>Approach</a>
            <a href="#contact" onClick={openContact}>
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <Page onContact={openContact} onOpenDiagram={setOpenDiagram} />
      </main>

      <footer className="at-footer">
        <div className="at-wrap at-footer-in">
          <span>Aspen Tree &copy; 2014–{year}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>

      {isContactOpen && <ContactModal onClose={closeContact} />}

      {openDiagram && (
        <Modal title={openDiagram.title} subtitle={openDiagram.blurb} wide className={isPanther ? "is-panther" : ""} onClose={closeDiagram}>
          <div className="at-fig-scroll">{React.createElement(DIAGRAMS[openDiagram.id])}</div>
        </Modal>
      )}
    </>
  );
};

export default App;
