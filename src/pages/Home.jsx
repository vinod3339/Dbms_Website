import { Link } from "react-router-dom";
import { course } from "../data/course";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("");

  const emailMatch = course.instructor.match(/[\w.+-]+@[\w.-]+\.\w+/);
  const email = emailMatch ? emailMatch[0] : null;
  const instructorParts = course.instructor
    .replace(email ? `, ${email}` : "", "")
    .split(",")
    .map((part) => part.trim());
  const instructorName = instructorParts[0] || course.instructor;
  const instructorAffiliation = instructorParts.slice(1).join(", ");

  return (
    <>
      <section className="course-hero">
        <div className="wrap">
          <span className="term-badge">
            {course.institution} / {course.semester} / AY {course.year}
          </span>
          <h1>
            {course.code}: {course.title}
          </h1>
          <p className="course-description">{course.description}</p>
        </div>
      </section>

      <section className="band grey">
        <div className="wrap">
          <blockquote className="course-quote">
            <p>{course.industry}</p>
            <cite>
              — {course.handoutDate ? `Course handout, ${course.handoutDate}` : `${course.code} Student Feedback`}
            </cite>
          </blockquote>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Course Staff</h2>
          <div className="staff-grid">
            <article className="staff-card">
              <p className="role">Instructor</p>
              <h3>{instructorName}</h3>
              {instructorAffiliation && <p className="small-note">{instructorAffiliation}</p>}
              {email && (
                <p>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              )}
            </article>
            {course.coordinator && (
              <article className="staff-card">
                <p className="role">Course Coordinator</p>
                <h3>{course.coordinator}</h3>
                <p className="small-note">Named by the department in the course handout.</p>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="band grey">
        <div className="wrap">
          <h2 className="section-title">Logistics</h2>
          <div className="split">
            <ul className="icon-list">
              <li>
                <svg className="list-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z" />
                </svg>
                <span>
                  <strong>Lectures:</strong>{" "}
                  {course.lectureHours ? `${course.lectureHours} hours per week. ` : ""}
                </span>
              </li>
              {(course.consultation || course.consultationVenue) && (
                <li>
                  <svg className="list-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                  </svg>
                  <span>
                    <strong>Office Hours:</strong>{" "}
                    {[course.consultation, course.consultationVenue].filter(Boolean).join(", ")}.
                  </span>
                </li>
              )}
              <li>
                <svg className="list-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                  <path d="M6.271 5.055a.5.5 0 0 1 .52.038l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 6 10.5v-5a.5.5 0 0 1 .271-.445" />
                </svg>
                <span>
                  <strong>Materials:</strong> The session plan, unit notes, SQL scripts, and practice
                  sets are on this site. Slide files will be linked from the schedule when they are
                  posted.
                </span>
              </li>
              <li>
                <svg className="list-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                  <path d="m2.165 15.803.02-.004c1.83-.363 2.948-.842 3.468-1.105A9 9 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.4 10.4 0 0 1-.524 2.318l-.003.011a11 11 0 0 1-.244.637c-.079.186.074.394.273.362a22 22 0 0 0 .693-.125m.8-3.108a1 1 0 0 0-.287-.801C1.618 10.83 1 9.468 1 8c0-3.192 3.004-6 7-6s7 2.808 7 6-3.004 6-7 6a8 8 0 0 1-2.088-.272 1 1 0 0 0-.711.074c-.387.196-1.24.57-2.634.893a11 11 0 0 0 .398-2" />
                </svg>
                <span>
                  <strong>Contact:</strong>{" "}
                  {course.notices ? `${course.notices}. ` : email ? `For course-related questions, email ${email}. ` : ""}
                  Assessment dates are announced by the department.
                </span>
              </li>
            </ul>

            <aside className="info-sidebar">
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <Link to="/schedule">Full Schedule</Link>
                </li>
                <li>
                  <Link to="/lectures">Detailed Session Plan</Link>
                </li>
                <li>
                  <Link to="/study/1">Unit Notes</Link>
                </li>
                <li>
                  <Link to="/assignments">Assignments</Link>
                </li>
                <li>
                  <Link to="/info">Course Info &amp; Policies</Link>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">What is this course about?</h2>
          <p>
            You will move from file systems and data models to ER design, relational algebra, SQL,
            normalization, transactions, concurrency control, recovery, and indexing.
          </p>
          <p>
            Lectures, practice assignments, and a design project are how the outcomes are exercised.
            Unit notes and SQL scripts are already posted. Slide decks and any change to the weekly
            plan will be added on the schedule page.
          </p>
          <p>These notes are here for anyone in the course to use.</p>
        </div>
      </section>
    </>
  );
}
