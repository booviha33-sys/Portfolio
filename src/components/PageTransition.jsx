import { useEffect } from "react";
import { motion } from "framer-motion";

export default function PageTransition({ title, children }) {
  useEffect(() => { document.title = `${title} | Booviha M`; }, [title]);
  return (
    <motion.div className="page" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = "", as = "div", ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay }} {...rest}>
      {children}
    </Tag>
  );
}
