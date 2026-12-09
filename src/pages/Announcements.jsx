import PageIntro from "../components/PageIntro";
import { announcements } from "../data/announcements";
import { course } from "../data/course";

export default function Announcements() {
  const lede =
    course.consultation && course.consultationVenue
      ? `Consultation is ${course.consultation.toLowerCase()} in ${course.consultationVenue}. Assessment dates are announced by the department.`
      : "Official course updates and announcements. Assessment dates are announced by the department.";

  return (
    <>
      <PageIntro hero title="Course Notices" lede={lede} />
      <section className="band grey">
        <div className="wrap">
          <div className="stack">
            {announcements.map((item) => (
              <article className="card" key={item.id}>
                <p className="kicker">{item.date}</p>
                <h2>{item.title}</h2>
                {item.body && <p>{item.body}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
