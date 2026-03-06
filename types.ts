export enum AppPhase {
  LANDING = 'LANDING',           // UI 1
  RECEPTION = 'RECEPTION',       // UI 2
  DEPARTMENTS = 'DEPARTMENTS',   // UI 3
  AGENT_VIEW = 'AGENT_VIEW',     // UI 4
  PLANNING = 'PLANNING'          // UI 4aa
}

export interface Department {
  id: string;
  name: string;
  description: string;
  stats: { label: string; value: string }[];
}

export enum DepartmentId {
  ACCOUNTS = 'ACCOUNTS',
  DESIGN = 'DESIGN',
  PROJECTS = 'PROJECTS'
}