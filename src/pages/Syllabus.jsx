import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { course } from "../data/course";
import { units } from "../data/syllabus";

function splitCitation(citation) {
  const parts = citation.split(",").map((part) => part.trim());
  if (parts.length >= 2) {
    return {
      title: parts[1],
      author: parts[0],
      details: parts.slice(2).join(", "),
    };
  }
  return { title: citation, author: "", details: "" };
}

export default function Syllabus() {
  const officialUnits = units.filter((unit) => unit.official);
  const supplementary = units.find((unit) => !unit.official);
  const metaParts = [
    course.code,
    course.semester,
    course.regulation,
    course.handoutDate ? `Handout dated ${course.handoutDate}` : null,
    course.ltpc ? `L–T–P–C ${course.ltpc}` : null,
    course.totalHours ? `${course.totalHours} hours` : null,
  ].filter(Boolean);

  return (
    <>
      <PageIntro
        hero
        title="Course Information"
        lede="Assessment breakdown, syllabus, and recommended readings."
        meta={metaParts.join(" · ")}
      />

      <section className="band grey">
        <div className="wrap info-grid">
          <div>
            {course.outcomes?.length > 0 && (
              <section id="outcomes">
                <h2 className="section-title">Course Outcomes</h2>
                <ol className="co-list">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome.id}>
                      <span>{outcome.id}</span>
                      <p>{outcome.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section id="assessment">
              <h2 className={course.outcomes?.length > 0 ? "section-title mt" : "section-title"}>
                Grading &amp; Assessment
              </h2>
              <p className="muted" style={{ marginTop: 0 }}>
                Duration, marks, and detailed weightage follow {course.regulation} and departmental
                instructions. Dates are announced by the department.
              </p>
              <div className="matrix-wrap">
                <table className="clean-table">
                  <thead>
                    <tr>
                      <th scope="col">Component</th>
                      <th scope="col">Weightage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.assessment.map((row) => (
                      <tr key={row.component}>
                        <th scope="row">{row.component}</th>
                        <td className="weight-cell">{row.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside className="info-sidebar-stack" aria-label="Course resources">
            <div className="info-sidebar">
              <h3>Course Syllabus</h3>
              <p className="small-note">Download the complete course syllabus PDF.</p>
              <div className="actions">
                {course.documents.map((document) => (
                  <a key={document.href} className="btn outline-sm" href={document.href} download>
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z" />
                      <path d="M4.603 14.087a.8.8 0 0 1-.438-.42c-.195-.388-.13-.776.08-1.102.198-.307.526-.568.897-.787a7.7 7.7 0 0 1 1.482-.645 20 20 0 0 0 1.062-2.227 7.3 7.3 0 0 1-.43-1.295c-.086-.4-.119-.796-.046-1.136.075-.354.274-.672.65-.823.192-.077.4-.12.602-.077a.7.7 0 0 1 .477.365c.088.164.12.356.127.538.007.188-.012.396-.047.614-.084.51-.27 1.134-.52 1.794a11 11 0 0 0 .98 1.686 5.8 5.8 0 0 1 1.334.05c.364.066.734.195.96.465.12.144.193.32.2.518.007.192-.047.382-.138.563a1.04 1.04 0 0 1-.354.416.86.86 0 0 1-.51.138c-.331-.014-.654-.196-.933-.417a5.7 5.7 0 0 1-.911-.95 11.7 11.7 0 0 0-1.997.406 11.3 11.3 0 0 1-1.02 1.51c-.292.35-.609.656-.927.787a.8.8 0 0 1-.58.029z" />
                    </svg>
                    Download {document.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="info-sidebar" id="books">
              <h3>Reference Texts</h3>
              <p className="small-note">Recommended textbooks and official documentation.</p>
              <ul className="ref-list">
                {course.textbooks.map((book) => {
                  const parsed = splitCitation(book.citation);
                  return (
                    <li key={book.id}>
                      <span className="ref-title">{parsed.title}</span>
                      {parsed.author && <span className="ref-meta">{parsed.author}</span>}
                      <span className="ref-meta">
                        Textbook ({book.id}){parsed.details ? ` · ${parsed.details}` : ""}
                      </span>
                    </li>
                  );
                })}
                {course.references.map((book) => {
                  const parsed = splitCitation(book.citation);
                  return (
                    <li key={book.id}>
                      <span className="ref-title">{parsed.title}</span>
                      {parsed.author && <span className="ref-meta">{parsed.author}</span>}
                      <span className="ref-meta">
                        Reference ({book.id}){parsed.details ? ` · ${parsed.details}` : ""}
                      </span>
                    </li>
                  );
                })}
                {course.web.map((item) => (
                  <li key={item.id}>
                    <a className="ref-title" href={item.href} target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                    <span className="ref-meta">Web resource ({item.id})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-sidebar">
              <h3>Coursework Overview</h3>
              <ul>
                <li>4 official syllabus units across 47 planned sessions</li>
                <li>Practice assignments &amp; relational design project</li>
                <li>Continuous assessments (CA-1 &amp; CA-2) and open-book exam</li>
                <li>End-semester examination per {course.regulation}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {officialUnits.length > 0 && (
        <section className="band" id="units">
          <div className="wrap">
            <h2 className="section-title">Course Content Overview</h2>
            <div className="overview-grid">
              {officialUnits.map((unit) => (
                <article className="overview-card" key={unit.id} id={`unit-${unit.id}`}>
                  <div className="overview-card-head">
                    <span className="unit-circle" aria-hidden="true">
                      {unit.id}
                    </span>
                    <h3>
                      Unit {unit.numeral}: {unit.title}
                    </h3>
                  </div>
                  <p className="overview-card-meta">
                    {unit.hours} hours · Sessions {unit.sessions[0]}–{unit.sessions[1]} ·{" "}
                    {unit.outcomes.join(", ")}
                  </p>
                  <p className="overview-card-desc">
                    {unit.topics.join("; ")}.
                    {unit.additional.length > 0
                      ? ` Additional topics: ${unit.additional.join("; ")}.`
                      : ""}
                  </p>
                  <div className="overview-card-links">
                    <Link className="material-link" to={`/study/${unit.id}`}>
                      Unit {unit.numeral} Study Note
                    </Link>
                    <Link className="material-link" to={`/lectures?unit=${unit.id}`}>
                      Sessions {unit.sessions[0]}–{unit.sessions[1]}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {supplementary && (
              <p className="small-note" style={{ marginTop: "1.25rem" }}>
                {supplementary.noteText}{" "}
                <Link to={`/study/${supplementary.id}`}>Open the supplementary note</Link>.
              </p>
            )}
          </div>
        </section>
      )}
    </>
  );
}
