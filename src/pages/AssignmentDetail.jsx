import { Link, useParams } from "react-router-dom";
import MarkdownFile from "../components/MarkdownFile";
import { assignmentBySlug } from "../data/assignments";
import { unitById } from "../data/syllabus";
import { usePageTitle } from "../hooks/usePageTitle";

export default function AssignmentDetail() {
  const { slug } = useParams();
  const assignment = assignmentBySlug(slug);
  usePageTitle(assignment ? assignment.title : "Assignment");

  if (!assignment) {
    return (
      <div className="page">
        <h1>Assignment not found</h1>
        <p>
          <Link to="/assignments">Back to assignments</Link>
        </p>
      </div>
    );
  }

  const unit = unitById(assignment.unit);
  const outcomes = assignment.outcomes ?? [];

  return (
    <div className="page narrow">
      <p className="kicker">
        <Link to="/assignments">Assignments</Link> · {assignment.id}
        {unit ? ` · Unit ${unit.numeral}` : ""}
        {outcomes.length > 0 ? ` · ${outcomes.join(", ")}` : ""}
      </p>
      {assignment.pdf ? (
        <>
          <h1>{assignment.title}</h1>
          <p className="lede">{assignment.brief}</p>
          <p className="actions">
            <a className="btn" href={assignment.pdf} target="_blank" rel="noreferrer">
              Open PDF
            </a>
            <a className="btn secondary" href={assignment.pdf} download>
              Download PDF
            </a>
            {assignment.sheetUrl && (
              <a
                className="btn secondary"
                href={assignment.sheetUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {assignment.sheetLabel || "Open Google Sheet"}
              </a>
            )}
          </p>
          <iframe
            src={assignment.pdf}
            title={assignment.pdfLabel || assignment.title}
            style={{
              width: "100%",
              height: "75vh",
              border: "1px solid var(--line)",
              borderRadius: "8px",
              marginTop: "1rem",
            }}
          />
        </>
      ) : assignment.href ? (
        <>
          <p>
            <a className="btn secondary" href={assignment.href} download>
              Download markdown
            </a>
          </p>
          <MarkdownFile src={assignment.href} />
        </>
      ) : (
        <>
          <h1>{assignment.title}</h1>
          <p className="lede">{assignment.brief}</p>
          <p className="muted">The detailed assignment sheet will be posted soon.</p>
        </>
      )}
    </div>
  );
}
