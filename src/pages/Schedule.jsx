import { Fragment } from "react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { lectures } from "../data/lectures";
import { unitById, units } from "../data/syllabus";

function practiceFor(sessions) {
  const numbers = new Set(sessions.map((session) => session.number));
  const links = [];
  if (numbers.has(12)) links.push({ to: "/assignments/github-task", label: "Assignment 1" });
  if (numbers.has(47)) links.push({ to: "/projects", label: "Design project" });
  return links;
}

export default function Schedule() {
  const officialUnits = units.filter((unit) => unit.official);
  const weeks = [];
  for (let index = 0; index < lectures.length; index += 3) {
    weeks.push(lectures.slice(index, index + 3));
  }

  let shownUnit = 0;

  return (
    <>
      <PageIntro
        hero
        title="Course Schedule"
        lede="Weekly session breakdown, unit study notes, practice assignments, and key milestones."
      />

      <section className="band grey">
        <div className="wrap">
          <div className="quick-chips" aria-label="Quick unit materials">
            {officialUnits.map((unit) => (
              <Link key={unit.id} className="material-link" to={`/study/${unit.id}`}>
                Unit {unit.numeral} Notes
              </Link>
            ))}
            <Link className="material-link" to="/lectures">
              [All Sessions]
            </Link>
          </div>

          <div className="matrix-wrap">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col" style={{ width: "12%" }}>Sessions</th>
                  <th scope="col" style={{ width: "33%" }}>Description</th>
                  <th scope="col" style={{ width: "27%" }}>Course Materials</th>
                  <th scope="col" style={{ width: "13%" }}>Practice</th>
                  <th scope="col" style={{ width: "15%" }}>Deadlines</th>
                </tr>
              </thead>
              <tbody>
                {weeks.map((sessions, index) => {
                  const unit = unitById(sessions[0]?.unit);
                  const showUnit = Boolean(unit && unit.id !== shownUnit);
                  if (unit) shownUnit = unit.id;
                  const practice = practiceFor(sessions);
                  const first = sessions[0].number;
                  const last = sessions[sessions.length - 1].number;
                  return (
                    <Fragment key={`week-${index + 1}`}>
                      {showUnit && (
                        <tr className="week-header">
                          <td colSpan={5}>
                            Unit {unit.numeral} · {unit.title}
                          </td>
                        </tr>
                      )}
                      <tr>
                        <td>
                          <strong>Week {index + 1}</strong>
                          <br />
                          <span className="small-note">
                            {first === last ? `Session ${first}` : `Sessions ${first}–${last}`}
                          </span>
                        </td>
                        <td>{sessions.map((session) => session.title).join("; ")}</td>
                        <td>
                          {unit && (
                            <Link className="material-link" to={`/study/${unit.id}`}>
                              [Unit {unit.numeral} Notes]
                            </Link>
                          )}
                          {sessions.map((session) => (
                            <Link
                              key={session.slug}
                              className="material-link"
                              to={`/lectures/${session.slug}`}
                            >
                              [Session {session.number}]
                            </Link>
                          ))}
                        </td>
                        <td>
                          {practice.map((item) => (
                            <Link key={item.to} className="material-link assignment" to={item.to}>
                              {item.label}
                            </Link>
                          ))}
                        </td>
                        <td>
                          {practice.length > 0 ? (
                            <span className="deadline-badge">Date to be announced</span>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
