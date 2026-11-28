import { Link } from "react-router-dom";
import { GraduationCap, Target, Sparkles, Mail } from "lucide-react";
import PageTransition, { Reveal } from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/profile";

const interests = ["Full Stack Development", "Artificial Intelligence", "Machine Learning", "Mobile Apps", "IoT"];

export default function About() {
  return (
    <PageTransition title="About">
      <div className="wrap">
        <SectionHeading eyebrow="Who I am" title="About Me" />
        <div className="two">
          <div>
            <Reveal><p>I’m Booviha M, a second-year B.E. Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sri Eshwar College of Engineering.</p></Reveal>
            <Reveal><p className="mu">I’m passionate about software development, artificial intelligence, and problem-solving. I enjoy transforming ideas into practical applications and exploring modern technologies.</p></Reveal>
            <Reveal><p className="mu">I have experience working with programming languages, frontend development, mobile application development, and AI-powered solutions.</p></Reveal>
            <Reveal><p className="mu">I continuously work on improving my technical knowledge through projects, certifications, competitions, and collaborative development.</p></Reveal>
            <h3 className="mt">Education</h3>
            <Reveal className="timeline">
              <div className="card">
                <div className="eyebrow">2025–2029</div>
                <h3>B.E. Computer Science and Engineering (AI &amp; ML)</h3>
                <p className="mu small flush">Sri Eshwar College of Engineering · CGPA: 8.0</p>
              </div>
            </Reveal>
          </div>
          <aside className="stack">
            <Reveal className="card"><h3><Mail size={18} /> Let’s connect</h3><p className="mu small">Open to ideas, projects and opportunities.</p><Link className="btn primary" to="/contact">Get In Touch</Link></Reveal>
            <Reveal className="card"><h3><GraduationCap size={18} /> Academic snapshot</h3><p className="mu flush">Year: Second<br />CGPA: 8.0<br />{profile.location}</p></Reveal>
            <Reveal className="card"><h3><Sparkles size={18} /> Interests</h3><ul className="pills">{interests.map((i) => <li key={i} className="pill">{i}</li>)}</ul></Reveal>
            <Reveal className="card"><h3><Target size={18} /> Career objective</h3><p className="mu flush">To become a skilled Full Stack Developer and build innovative, scalable, and impactful applications while continuously exploring emerging technologies.</p></Reveal>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}