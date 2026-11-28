import { Trophy, Award } from "lucide-react";
import PageTransition, { Reveal } from "../components/PageTransition";
import SectionHeading from "../components/SectionHeading";
import { achievements, certifications } from "../data/achievements";

function Cert({ item, icon: Icon, label, i }) {
  return (
    <Reveal delay={(i % 3) * 0.07} className="card hoverlift">
      <div className="thumb">{item.image ? <img src={item.image} alt={`${item.title} certificate`} loading="lazy" /> : <Icon size={40} />}</div>
      <span className="badge">{label}</span>
      <h3>{item.title}</h3>
      <p className="mu small flush">{item.detail}</p>
    </Reveal>
  );
}

export default function Achievements() {
  return (
    <PageTransition title="Achievements">
      <div className="wrap">
        <SectionHeading eyebrow="Recognition" title="Achievements & Certifications" />
        <div className="grid">{achievements.map((a, i) => <Cert key={a.title} item={a} icon={Trophy} label="Achievement" i={i} />)}</div>
        <h3 className="mt">Certifications</h3>
        <div className="grid">{certifications.map((c, i) => <Cert key={c.title} item={c} icon={Award} label="Certification" i={i} />)}</div>
        <p className="mu small">Certificate image previews can be added once the real files are available.</p>
      </div>
    </PageTransition>
  );
}
