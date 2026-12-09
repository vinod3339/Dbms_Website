import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { lectures } from "../data/lectures";
import { units } from "../data/syllabus";

export default function Lectures() {
  const [params, setParams] = useSearchParams();
  const unitParam = params.get("unit") ?? "all";
  const [query, setQuery] = useState("");
  const officialUnits = units.filter((unit) => unit.official);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return lectures.filter((lecture) => {
      const unitOk = unitParam === "all" || lecture.unit === Number(unitParam);
      const haystack = `${lecture.number} ${lecture.title} ${lecture.summary ?? ""} ${lecture.co ?? ""}`.toLowerCase();
      return unitOk && haystack.includes(needle);
    });
  }, [query, unitParam]);

  function chooseUnit(value) {
    if (value === "all") setParams({});
    else setParams({ unit: value });
  }

  return (
    <>
      <PageIntro
        hero
        title="Detailed Session Plan"
        lede="Course sessions, topics, teaching methods, and textbook references."
      />

      <section className="band grey">
        <div className="wrap">
          <div className="filters">
            <button
              type="button"
              className={unitParam === "all" ? "on" : undefined}
              onClick={() => chooseUnit("all")}
            >
              All
            </button>
            {officialUnits.map((unit) => (
              <button
                key={unit.id}
                type="button"
                className={unitParam === String(unit.id) ? "on" : undefined}
                onClick={() => chooseUnit(String(unit.id))}
              >
                Unit {unit.numeral}
              </button>
            ))}
            <label className="search">
              <span className="sr-only">Search sessions</span>
              <input
                type="search"
                value={query}
                placeholder="Search title or outcome"
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
          <p className="small-note" aria-live="polite" style={{ marginTop: "0.75rem" }}>
            {visible.length} session{visible.length === 1 ? "" : "s"}
          </p>

          {officialUnits.length > 0 ? (
            officialUnits.map((unit) => {
              const rows = visible.filter((lecture) => lecture.unit === unit.id);
              if (rows.length === 0) return null;
              return (
                <section key={unit.id} style={{ marginTop: "1.75rem" }}>
                  <div className="section-head">
                    <h2 className="section-title" style={{ flex: 1, marginBottom: 0 }}>
                      Unit {unit.numeral} · {unit.title}
                    </h2>
                    <Link className="material-link" to={`/study/${unit.id}`}>
                      Unit {unit.numeral} Study Note
                    </Link>
                  </div>
                  <div className="matrix-wrap">
                    <table className="schedule-table">
                      <thead>
                        <tr>
                          <th scope="col" style={{ width: "8%" }}>No.</th>
                          <th scope="col" style={{ width: "44%" }}>Topic</th>
                          <th scope="col" style={{ width: "10%" }}>CO</th>
                          <th scope="col" style={{ width: "20%" }}>Method</th>
                          <th scope="col" style={{ width: "18%" }}>Reference</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((lecture) => (
                          <tr key={lecture.slug}>
                            <td>{lecture.number}</td>
                            <td>
                              <strong>
                                <Link to={`/lectures/${lecture.slug}`}>{lecture.title}</Link>
                              </strong>
                            </td>
                            <td>{lecture.co || "—"}</td>
                            <td>{lecture.method}</td>
                            <td>{lecture.reference}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })
          ) : visible.length > 0 ? (
            <div className="matrix-wrap" style={{ marginTop: "1rem" }}>
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "8%" }}>No.</th>
                    <th scope="col" style={{ width: "44%" }}>Topic</th>
                    <th scope="col" style={{ width: "10%" }}>CO</th>
                    <th scope="col" style={{ width: "20%" }}>Method</th>
                    <th scope="col" style={{ width: "18%" }}>Reference</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((lecture) => (
                    <tr key={lecture.slug}>
                      <td>{lecture.number}</td>
                      <td>
                        <strong>
                          <Link to={`/lectures/${lecture.slug}`}>{lecture.title}</Link>
                        </strong>
                      </td>
                      <td>{lecture.co || "—"}</td>
                      <td>{lecture.method}</td>
                      <td>{lecture.reference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {visible.length === 0 && <p>No session matches that filter.</p>}
        </div>
      </section>
    </>
  );
}
