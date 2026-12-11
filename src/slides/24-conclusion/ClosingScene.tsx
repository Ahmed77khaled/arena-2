// Unnumbered, presenter-triggered closing card. The shield is the persistent original opening SVG in the presentation world.
export function ClosingScene({visible}:{visible:boolean}) {
  return <div className="cv-ending" aria-hidden={!visible} inert={!visible}>
    <div className="cv-ending-brand"><i/> X-IDS · CYBERSECURITY RESEARCH</div>
    <h2 id="cv-ending-title">THANK <b>YOU</b></h2>
    <p>Questions &amp; Discussion</p>
    <div className="cv-ending-rule" aria-hidden="true"/>
    <span className="cv-ending-subtitle">Network Intrusion Detection System</span>
  </div>;
}
