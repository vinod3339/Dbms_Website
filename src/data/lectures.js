const rows = [
  [1, 1, "CO1", "DBMS: introduction, purpose and applications", "Lecture + discussion", "T1, T2", "A database is a shared collection of related data. A DBMS is the software that defines, stores, and queries it. Banking, university records, reservations, and retail systems are the usual settings for the opening discussion."],
  
]
export const lectures = rows.map(([number, unit, co, title, method, reference, summary]) => ({
  number,
  unit,
  title,
  method,
  reference,
  summary,
  slug: `session-${String(number).padStart(2, "0")}`,
}));

export function lectureBySlug(slug) {
  return lectures.find((lecture) => lecture.slug === slug);
}
