import { publicUrl } from "../utils/publicUrl";

export const assignments = [
  {
    id: "Assignment-1",
    slug: "github-task",
    title: "Install Git and GitHub, and create a repository",
    href: null,
    pdf: publicUrl("/materials/assignments/DBMS_Lab_Task_Git_GitHub_VSCode.pdf"),
    pdfLabel: "Git, GitHub & VS Code Guide (PDF)",
    sheetUrl:
      "https://docs.google.com/spreadsheets/d/1XcZzMEYT1bB2q4BpWmwV_LPQELfoAPNHm7-0dNUt104/edit?gid=0#gid=0",
    sheetLabel: "Student Sheet (Google Sheets)",
    brief:
      "This assignment is to ensure that you have Git and GitHub set up on your system. You will need to install Git, create a GitHub account, and create a new repository. This will be the foundation for all future assignments and submissions.",
  },
  {
    id: "Assignment-2",
    title: "ER Diagram design using Draw.io",
    slug: "er-diagram-design",
    href: null,
    pdf: publicUrl("/materials/assignments/ER_Model_Design_Lab_Task.pdf"),
    pdfLabel: "ER Diagram Design Guide (PDF)",
    brief:
      "This assignment is to practice designing an Entity-Relationship (ER) diagram using Draw.io. You will be given a scenario and you need to create an ER diagram that represents the entities, relationships, and attributes.",
  },
  {
    id: "Assignment-3",
    slug: "oracle-26ai-users-roles-privileges",
    title: "Oracle Database 26ai: Installation, Users, Roles & Privileges",
    href: null,
    pdf: publicUrl("/materials/assignments/Oracle_26ai_Users_Roles_Privileges_Lab.pdf"),
    pdfLabel: "Oracle 26ai Lab Guide (PDF)",
    brief:
      "Install Oracle AI Database 26ai Free and Oracle SQL Developer, connect to the pluggable database (FREEPDB1), and practice creating users and roles, granting and revoking system and object privileges, and verifying access.",
  },
];

export function assignmentBySlug(slug) {
  return assignments.find((item) => item.slug === slug);
}
