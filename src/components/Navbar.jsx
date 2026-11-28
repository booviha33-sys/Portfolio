import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import HireMenu from "./HireMenu";
import { resumeHref, resumeProps } from "../data/profile";

const links = [
  { to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" }, { to: "/achievements", label: "Achievements" }, { to: "/contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  // Close the menu whenever the page changes
  useEffect(() => { setOpen(false); }, [pathname]);

  // Close on outside click / Escape (only while open)
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e) => { if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Close the mobile menu if the window grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");
    const onChange = (e) => { if (e.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="header" ref={headerRef}>
      <div className="wrap nav">
        <Link to="/" className="logo" onClick={close}>BOOVIHA</Link>

        <nav id="main-menu" aria-label="Main" className={`links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={close}
              className={({ isActive }) => (isActive ? "on" : "")}>{l.label}</NavLink>
          ))}
          {/* Mobile menu only: Resume + Hire Me */}
          <a className="btn mobile-only" href={resumeHref} {...resumeProps} onClick={close}><FileText size={16} /> Resume</a>
          <HireMenu className="mobile-only" onNavigate={close} />
        </nav>

        <div className="right">
          {/* Desktop only: Resume + Hire Me */}
          <a className="btn desk-only" href={resumeHref} {...resumeProps}><FileText size={16} /> Resume</a>
          <HireMenu className="desk-only" />
          <button className="btn icon" onClick={toggleTheme} aria-label="Toggle light or dark theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="btn icon burger" onClick={() => setOpen((o) => !o)} aria-expanded={open}
            aria-controls="main-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X key="x" size={18} /> : <Menu key="m" size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}