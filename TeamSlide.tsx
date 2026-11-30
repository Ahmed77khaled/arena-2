import { members } from "./deck";
export function TeamSlide({ active }: { active: boolean }) {
  return (
    <section className="team-slide" aria-labelledby="team-heading">
      <div className="team-intro">
        <div className="eyebrow">
          <em /> PROJECT CONTRIBUTORS
        </div>
        <h2 id="team-heading">Our Team</h2>
        <p>The research group behind the X-IDS intrusion detection system.</p>
      </div>
      <ul className="team-cards">
        {members.map(({ id, name, role, isPresenter }, i) => (
          <li
            key={id}
            style={{ transitionDelay: active ? `${380 + i * 80}ms` : "0ms" }}
          >
            <div className="member-index">
              <span>MEMBER / {id}</span>
              <i />
              {isPresenter && <b className="presenter-badge">Presenter</b>}
            </div>
            <div className="member-body">
              <h3>{name}</h3>
              <span>{role ?? "Role to be confirmed"}</span>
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
