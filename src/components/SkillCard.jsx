import { motion } from "framer-motion";

export default function SkillCard({ category, icon: Icon, items, index = 0 }) {
  return (
    <motion.article layout className="card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
      whileHover={{ y: -6 }}>
      <div className="card-head"><span className="iconbox"><Icon size={20} /></span><h3>{category}</h3></div>
      <ul className="pills">{items.map((s) => <li key={s} className="pill">{s}</li>)}</ul>
    </motion.article>
  );
}
