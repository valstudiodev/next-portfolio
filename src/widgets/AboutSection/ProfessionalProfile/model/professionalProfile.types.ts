export type ProfessionalProfileType =
  | 'role'
  | 'based'
  | 'strengths'
  | 'stack'
  | 'motto'

export interface ProfessionalProfileItem {
  id: ProfessionalProfileType;
  label: string;
  text: string;
}