import { useState } from "react";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { skills } from "../data/skills";

export default function Skills() {
  const [filter, setFilter] = useState("All");
  const shown = skills.filter((s) => filter === "All" || s.category === filter);
  return (
    <PageTransition title="Skills">
      <div className="wrap">
        <SectionHeading eyebrow="Toolbox" title="Technical Skills">Grouped by area, with no made-up proficiency scores.</SectionHeading>
        <div className="chips" role="group" aria-label="Filter skills">
          {["All", ...skills.map((s) => s.category)].map((c) => (
            <button key={c} className={`chip ${filter === c ? "on" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
        <motion.div layout className="grid">
          {shown.map((s, i) => <SkillCard key={s.category} {...s} index={i} />)}
        </motion.div>
      </div>
    </PageTransition>
  );
}
