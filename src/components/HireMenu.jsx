import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, Mail, Phone, MessageCircle, Linkedin, Copy, Check, Download } from "lucide-react";
import { profile, RESUME_PATH } from "../data/profile";

const digits = profile.phone.replace(/\D/g, ""); // 919087682565
const items = [
  { href: `mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Booviha M")}&body=${encodeURIComponent("Hi Booviha,\n\n")}`,
    icon: Mail, title: "Email me", sub: profile.email },
  { href: `https://wa.me/${digits}?text=${encodeURIComponent("Hi Booviha, I found your portfolio.")}`,
    icon: MessageCircle, title: "WhatsApp", sub: "Chat instantly", ext: true },
  { href: `tel:+${digits}`, icon: Phone, title: "Call", sub: profile.phone },
  { href: profile.linkedin, icon: Linkedin, title: "LinkedIn", sub: "Send a message", ext: true },
];

// One-click ways for a recruiter to reach you (different from the Contact page form).
export default function HireMenu({ className = "", onNavigate }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const done = () => { setOpen(false); onNavigate?.(); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch {}
    setCopied(true);
    setTimeout(() => { setCopied(false); done(); }, 900);
  };

  return (
    <div className={`hire ${className}`} ref={ref}>
      <button className="btn connect" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Briefcase size={16} /> Hire Me <ChevronDown size={14} className={`chev ${open ? "flip" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="hire-pop" role="menu" initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
            <div className="hire-head">Reach me directly</div>
            {items.map(({ href, icon: Icon, title, sub, ext }) => (
              <a key={title} role="menuitem" className="hire-item" href={href} onClick={done}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ic"><Icon size={17} /></span>
                <span><strong>{title}</strong><small>{sub}</small></span>
              </a>
            ))}
            <button role="menuitem" className="hire-item" onClick={copy}>
              <span className="ic">{copied ? <Check size={17} /> : <Copy size={17} />}</span>
              <span><strong>{copied ? "Copied ✓" : "Copy email"}</strong><small>Paste it anywhere</small></span>
            </button>
            {RESUME_PATH && (
              <a role="menuitem" className="hire-item" href={RESUME_PATH} download onClick={done}>
                <span className="ic"><Download size={17} /></span>
                <span><strong>Download resume</strong><small>PDF</small></span>
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}