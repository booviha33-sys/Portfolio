import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </span>
      </div>
    </footer>
  );
}
