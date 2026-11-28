import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects, categories } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <PageTransition title="Projects">
      <div className="wrap">
        <SectionHeading eyebrow="Selected work" title="Projects">Repository and demo buttons appear only when a real link exists.</SectionHeading>
        <div className="chips" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} className={`chip ${filter === c ? "on" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => <ProjectCard key={p.id} project={p} onOpen={setActive} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div className="card modal" role="dialog" aria-modal="true" aria-label={active.name}
              initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="btn icon close" onClick={() => setActive(null)} aria-label="Close details" autoFocus><X size={18} /></button>
              <span className={`badge ${active.status !== "Project" ? "alt" : ""}`}>{active.status}</span>
              <span className="badge">{active.category}</span>
              <h2>{active.name}</h2>
              <p className="mu">{active.description}</p>
              {active.features && <><h3>Features</h3><ul className="mu">{active.features.map((f) => <li key={f}>{f}</li>)}</ul></>}
              <h3>Tech stack</h3>
              <ul className="pills">{active.tech.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
              <div className="row">
                {active.github && <a className="btn" href={active.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
                {active.demo && <a className="btn" href={active.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo</a>}
                {!active.github && !active.demo && <span className="mu small">No public links yet.</span>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
