export type ProfessionalProfileType =
  | 'role'
  | 'locate'
  | 'strengths'
  | 'stack'
  | 'motto'

export interface ProfessionalProfileItem {
  id: ProfessionalProfileType;
  label: string;
  text: string;
}