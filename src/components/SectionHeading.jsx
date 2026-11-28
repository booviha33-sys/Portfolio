import { Reveal } from "./PageTransition";

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="heading">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="title">{title}</h2>
      {children && <p className="sub">{children}</p>}
    </Reveal>
  );
}
