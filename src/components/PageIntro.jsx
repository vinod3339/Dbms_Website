import { usePageTitle } from "../hooks/usePageTitle";

export default function PageIntro({ kicker, title, lede, meta, hero = false, children }) {
  usePageTitle(title);

  if (hero) {
    return (
      <section className="course-hero subpage">
        <div className="wrap">
          {kicker && <span className="term-badge">{kicker}</span>}
          <h1>{title}</h1>
          {lede && <p className="hero-lead">{lede}</p>}
          {meta && <p className="hero-meta">{meta}</p>}
          {children}
        </div>
      </section>
    );
  }

  return (
    <header className="page-intro">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </header>
  );
}
