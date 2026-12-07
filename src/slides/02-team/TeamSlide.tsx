import { members } from "../../deck";
import { CyberPortrait } from "./CyberPortrait";
export function TeamSlide({ active, scanActive = active }: { active: boolean; scanActive?: boolean }) {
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
            <CyberPortrait id={id} index={i} active={scanActive} />
            <div className="member-index">
              <span>MEMBER / {id}</span>
              <i />
              {isPresenter && <b className="presenter-badge">Presenter</b>}
            </div>
            <div className="member-body">
              <h3>{name}</h3>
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
