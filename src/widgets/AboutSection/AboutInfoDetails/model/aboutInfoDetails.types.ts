import type { ReactNode } from "react";


export interface AboutInfoDetailsData {
  logo: string;

  heading: {
    name: string;
    description: string;
  };

  profession: string;

  location: {
    country: string;
    city: string;
  };

  strengths: AboutStrength[];

  stacks: AboutStack[];
}

export interface AboutStrength {
  id: string;
  label: string;
}

export interface AboutStack {
  id: string;
  name: string;
  icon: string;
}