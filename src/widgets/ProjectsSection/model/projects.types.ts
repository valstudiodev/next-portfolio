import { ReactNode } from "react";

export type ProjectCategory =
  | 'all'
  | 'multipage'
  | 'single-page'
  | 'landing-page'

export interface ProjectsCategoryItem {
  id: ProjectCategory;
  label: string;
  icon?: ReactNode;
}

