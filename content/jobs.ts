// Open roles. Keep empty until real vacancies are confirmed —
// the section then shows the "send us your CV" fallback.
export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  summary: string;
  // TODO: add real requirements/responsibilities per role
  responsibilities: string[];
}

export const jobs: Job[] = [
  // TODO: add confirmed vacancies here
];
