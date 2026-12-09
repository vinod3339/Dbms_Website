import { course } from "../data/course";

export default function Footer() {
  const emailMatch = course.instructor?.match(/[\w.+-]+@[\w.-]+\.\w+/);
  const email = emailMatch ? emailMatch[0] : null;
  const consultationLine = [course.consultation, course.consultationVenue]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="course-footer">
      <div className="wrap">
        <div>
          <p style={{ marginTop: 0 }}>
            <strong>{course.code}</strong> — {course.title}
          </p>
          <p className="footer-sub">
            {course.institution} / {course.semester} / AY {course.year}
          </p>
        </div>
        <div className="footer-right">
          {email && (
            <p style={{ marginTop: 0 }}>
              <a className="footer-mail" href={`mailto:${email}`}>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                </svg>
                {email}
              </a>
            </p>
          )}
          <p className="footer-sub">
            {consultationLine
              ? `Chamber consultation: ${consultationLine}.`
              : "Lecture notes and assignments are updated as the course progresses."}
          </p>
        </div>
      </div>
    </footer>
  );
}
