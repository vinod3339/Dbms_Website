import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { assignments } from "../data/assignments";
import { unitById } from "../data/syllabus";

const extra = {
  id: "Project",
  slug: null,
  title: "Department seminar series",
  unit: 1,
  outcomes: ["CO1", "CO2", "CO3", "CO4"],
  href: "/projects",
  brief:
    "A design exercise: ER diagram, schema, normal form, ten SQL statements, and one transaction. It prepares you for the open-book assignment. It is not an extra credit.",
};

export default function Assignments() {
  const items = [
    ...assignments.map((item) => ({ ...item, href: `/assignments/${item.slug}` })),
    extra,
  ];

  return (
    <>
      <PageIntro
        hero
        title="Assignments & Project"
        lede="Practice assignments and the relational design project. Briefs and handouts are provided for each task."
      />

      <section className="band grey">
        <div className="wrap">
          <aside className="policy-callout">
            <h2>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
              </svg>
              Submission &amp; Collaboration Policy
            </h2>
            <p>
              Write the answers and hand them in as the department instructs. Discussing a problem
              with classmates is fine, but the write-up and SQL you submit must be your own. See{" "}
              <Link to="/info">Course Info</Link> for full assessment details.
            </p>
          </aside>

          {items.map((item) => {
            const unit = unitById(item.unit);
            const outcomes = item.outcomes ?? [];
            return (
              <article className="assignment-card" key={item.id}>
                <div>
                  <div className="assignment-header-row">
                    <p className="pa-number">{item.id}</p>
                    {item.id === "Project" ? (
                      <span className="unit-pill">Design Project</span>
                    ) : unit ? (
                      <span className="unit-pill">Unit {unit.numeral}</span>
                    ) : null}
                  </div>
                  <h2>
                    <Link to={item.href}>{item.title}</Link>
                  </h2>
                  <p className="assignment-brief">{item.brief}</p>
                  {outcomes.length > 0 && (
                    <div className="topic-row">
                      {outcomes.map((outcome) => (
                        <span key={outcome}>{outcome}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="assignment-side">
                  <div className="meta-block">
                    <span className="meta-label">Due Date</span>
                    <p className="due-date">To be announced</p>
                  </div>
                  {item.pdf ? (
                    <a
                      className="material-link"
                      href={item.pdf}
                      target="_blank"
                      rel="noreferrer"
                      download
                    >
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2M9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z" />
                        <path d="M8.5 6.5a.5.5 0 0 0-1 0v3.793L6.354 9.146a.5.5 0 1 0-.708.708l2 2a.5.5 0 0 0 .708 0l2-2a.5.5 0 0 0-.708-.708L8.5 10.293z" />
                      </svg>
                      {item.pdfLabel || "Download PDF"}
                    </a>
                  ) : (
                    <Link className="material-link" to={item.href}>
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z" />
                      </svg>
                      Open Brief
                    </Link>
                  )}
                  {item.sheetUrl && (
                    <a
                      className="material-link assignment"
                      href={item.sheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm15 2h-4v3h4zm0 4h-4v3h4zm0 4h-4v3h3a1 1 0 0 0 1-1zm-5 3v-3H6v3zm-5 0v-3H1v2a1 1 0 0 0 1 1zm-4-4h4V8H1zm0-4h4V4H1zm5-3v3h4V4zm4 4H6v3h4z" />
                      </svg>
                      {item.sheetLabel || "Open Google Sheet"}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
