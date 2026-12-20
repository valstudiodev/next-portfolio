import { ReactNode } from "react";

export type SocialMediaType = 'linkedln' | 'github' | 'gmail'

export interface SocialMediaItemParams {
  id: string;
  label: string;
  url: string;
  icon: string;
  // type: SocialMediaType;
}