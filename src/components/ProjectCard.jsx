import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project: p, onOpen }) {
  return (
    <motion.article layout className="card project" initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}>
      <div className="thumb"><span>{p.emoji}</span></div>
      <div>
        <span className={`badge ${p.status !== "Project" ? "alt" : ""}`}>{p.status}</span>
        <span className="badge">{p.category}</span>
      </div>
      <h3>{p.name}</h3>
      <p className="mu small">{p.description}</p>
      <ul className="pills">{p.tech.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
      <div className="row tight">
        <button className="btn" onClick={() => onOpen(p)}>View Details</button>
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
        {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo</a>}
      </div>
    </motion.article>
  );
}
