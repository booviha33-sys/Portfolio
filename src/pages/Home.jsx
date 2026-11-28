import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download, ChevronDown } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { profile, resumeHref, resumeProps } from "../data/profile";

const titles = ["Full Stack Developer", "Aspiring Software Engineer", "AI/ML Enthusiast"];
const chips = [["React", "6%", "-4%", 0], ["Python", "20%", "-6%", 1], ["Flutter", "70%", "-8%", 2], ["IoT", "88%", "2%", 3]];

function useTypewriter(reduced) {
  const [text, setText] = useState(reduced ? titles[0] : "");
  useEffect(() => {
    if (reduced) return;
    let i = 0, c = 0, del = false, t;
    const tick = () => {
      const w = titles[i];
      c += del ? -1 : 1;
      setText(w.slice(0, c));
      let d = del ? 35 : 80;
      if (!del && c === w.length) { del = true; d = 1400; }
      else if (del && c === 0) { del = false; i = (i + 1) % titles.length; d = 300; }
      t = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(t);
  }, [reduced]);
  return text;
}

export default function Home() {
  const reduced = useReducedMotion();
  const text = useTypewriter(reduced);
  return (
    <PageTransition title="Home">
      <div className="wrap hero">
        <div>
          <div className="eyebrow">Aspiring Software Engineer</div>
          <h1>Hi, I’m <span className="grad">Booviha M.</span></h1>
          <div className="tw" aria-label={titles.join(", ")}>{text}<i className="caret" /></div>
          <p className="mu">I’m a Computer Science and Engineering student specializing in AI &amp; ML, passionate about building modern web applications and intelligent technology solutions.</p>
          <div className="row">
            <Link className="btn primary" to="/projects">Explore My Work <ArrowRight size={16} /></Link>
            <Link className="btn" to="/contact">Get In Touch</Link>
            <a className="btn" href={resumeHref} {...resumeProps}><Download size={16} /> Download Resume</a>
          </div>
          <div className="row">
            <motion.a whileHover={{ y: -3, scale: 1.08 }} className="btn icon" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></motion.a>
            <motion.a whileHover={{ y: -3, scale: 1.08 }} className="btn icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></motion.a>
            <motion.a whileHover={{ y: -3, scale: 1.08 }} className="btn icon" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></motion.a>
          </div>
          <div className="scroll"><ChevronDown size={16} /> Scroll to explore</div>
        </div>
        <div className="visual" aria-hidden="true">
          <div className="codewin">
            <div className="codebar"><i /><i /><i /><span>booviha.js</span></div>
            <pre><code>
<b className="k">const</b> <b className="p">booviha</b> = {"{"}{"\n"}
{"  "}role: <b className="s">"Full Stack Developer"</b>,{"\n"}
{"  "}studying: <b className="s">"CSE (AI and ML)"</b>,{"\n"}
{"  "}college: <b className="s">"Sri Eshwar College of Engineering"</b>,{"\n"}
{"  "}stack: [<b className="s">"React"</b>, <b className="s">"Flutter"</b>,{"\n"}
{"          "}<b className="s">"Python"</b>, <b className="s">"Firebase"</b>],{"\n"}
{"  "}interests: [<b className="s">"AI/ML"</b>, <b className="s">"IoT"</b>],{"\n"}
{"  "}location: <b className="s">"Tiruppur, India"</b>,{"\n"}
{"}"};
            </code></pre>
          </div>
          {chips.map(([n, top, side, k]) => (
            <motion.span key={n} className="float" style={{ top, [k % 2 ? "right" : "left"]: side }}
              animate={reduced ? {} : { y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, delay: k * 0.8 }}>{n}</motion.span>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}