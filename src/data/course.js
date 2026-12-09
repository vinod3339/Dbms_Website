import { publicUrl } from "../utils/publicUrl";

export const course = {
  institution: "GMRIT Deemed to be University",
  school: "School of Advanced Computing",
  department: "Department of Computer Science and Engineering",
  degree: "B.Tech.",
  program: "Computer Science and Engineering",
  semester: "IV Semester",
  regulation: "Academic Regulation 2023",
  year: "2026–27",
  code: "23IT304",
  title: "Database Management Systems",
  instructor: "Mr. S. Vinod Kumar, Assistant Professor,  vinodkumar.s@gmritdu.edu.in",
  description:
    "Database Management Systems introduces the principles and practices used to organize, store, retrieve, and manage data. The course covers database fundamentals, data models, ER modelling, the relational model, relational algebra and calculus, SQL, integrity constraints, normalization, transaction management, concurrency control, recovery, indexing, and file organization.",
  industry:
    "Take it. DBMS taught me how to organize data, design powerful databases, and build real-world applications.",
  objectives: [
    "Introduce database concepts, database system architecture, data independence, and major data models.",
    "Develop the ability to represent real-world requirements using ER models and database design concepts.",
    "Explain relational database concepts, relational algebra, relational calculus, SQL, and integrity constraints.",
    "Apply normalization and schema refinement techniques to improve database design and reduce redundancy.",
    "Understand transaction processing, concurrency control, serializability, and database recovery mechanisms.",
    "Examine locking protocols, indexing methods, and file organization techniques for efficient data access.",
  ],
  textbooks: [
    {
      id: "T1",
      citation:
        "Elmasri and Navathe, Fundamentals of Database Systems, Pearson Education, 7th Edition, 2016.",
    },
    {
      id: "T2",
      citation:
        "Silberschatz and Korth, Database System Concepts, McGraw Hill, 7th Edition, 2020.",
    },
  ],
  references: [
    {
      id: "R1",
      citation: "Soraya Sedkaoui, Data Analytics and Big Data, Wiley, 1st Edition, 2018.",
    },
    {
      id: "R2",
      citation:
        "Peter Rob and Carlos Coronel, Database Systems: Design, Implementation and Management, 9th Edition, 2010.",
    },
    {
      id: "R3",
      citation:
        "Raghurama Krishnan and Johannes Gehrke, Database Management Systems, Tata McGraw-Hill, 3rd Edition, 2003.",
    },
    {
      id: "R4",
      citation:
        "C. J. Date, An Introduction to Database Systems, Pearson Education, 8th Edition, 2006.",
    },
  ],
  web: [
    {
      id: "W1",
      label: "PostgreSQL documentation",
      href: "https://www.postgresql.org/docs/",
    },
    {
      id: "W2",
      label: "MySQL reference manual",
      href: "https://dev.mysql.com/doc/",
    },
  ],
  documents: [
    {
      label: "Syllabus PDF",
      href: publicUrl("/materials/official/DBMS-Syllabus.pdf"),
    },
    {
      label: "Lab Course PDF",
      href: publicUrl("/materials/official/DBMS-Lab-Course.pdf"),
    }
  ],
  assessment: [
    {
      component: "Continuous Assessment – 1",
      weight:"40 Marks",
    },
    {
      component: "Continuous Assessment – 2",
      weight:"40 Marks",
    },
    {
      component: "Open Book / Assignment Examination",
      weight: "30 Marks",
    },
    {
      component: "End Semester Examination",
      weight: "70 Marks",
    },
  ],
};

