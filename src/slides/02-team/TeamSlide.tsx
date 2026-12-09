import { members } from "../../deck";
import { CyberPortrait } from "./CyberPortrait";
const shortNames: Readonly<Record<string, string>> = {
  "01": "Abdul Rahman Nasr", "02": "Ahmed Elfalah", "03": "Amr Elrefaiy",
  "04": "Amr Elmowafy", "05": "Aya Mosleh",
};
export function TeamSlide({ active }: { active: boolean }) {
  return (
    <section className="team-slide" aria-labelledby="team-heading">
      <div className="team-intro">
        <div className="eyebrow">
          <em /> PROJECT CONTRIBUTORS
        </div>
        <h2 id="team-heading">Our Team</h2>
        <p>Five team members. One network security project.</p>
      </div>
      <ul className="team-cards">
        {members.map(({ id, name, role, isPresenter }, i) => (
          <li
            key={id}
            style={{ transitionDelay: active ? `${380 + i * 80}ms` : "0ms" }}
          >
            <CyberPortrait id={id} index={i} active={active} />
            <div className="member-index">
              <span>MEMBER / {id}</span>
              <i />
              {isPresenter && <b className="presenter-badge">Presenter</b>}
            </div>
            <div className="member-body">
              <h3>{shortNames[id] ?? name}</h3>
              <span>{role}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="team-figure">
        <span>FIG. 02</span> &nbsp;/&nbsp; TEAM NETWORK
      </div>
    </section>
  );
}
