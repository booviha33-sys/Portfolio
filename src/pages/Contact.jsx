import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import PageTransition, { Reveal } from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import { profile } from "../data/profile";

export default function Contact() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Arrived via the "Let's Connect" button: scroll to the form and focus the first field
  useEffect(() => {
    if (!state?.focusForm) return;
    const t = setTimeout(() => {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("name")?.focus({ preventScroll: true });
      navigate(".", { replace: true, state: null });
    }, 500);
    return () => clearTimeout(t);
  }, [state, navigate]);

  return (
    <PageTransition title="Contact">
      <div className="wrap">
        <SectionHeading eyebrow="Contact" title="Let’s Build Something Together.">
          Have an idea, project, or opportunity? I’d love to connect and explore how we can create something meaningful together.
        </SectionHeading>
        <div className="two">
          <Reveal><ContactForm /></Reveal>
          <Reveal className="card info">
            <h3>Reach me</h3>
            <a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
            <a href="tel:+919087682565"><Phone size={18} /> {profile.phone}</a>
            <span><MapPin size={18} /> {profile.location}</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub profile</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn profile</a>
          </Reveal>
        </div>
      </div>
    </PageTransition>
  );
}