import type { ElementType } from 'react';

export type Theme = 'dark' | 'light';

export interface NavLink {
  name: string;
  href: string;
}

export interface FeatureItem {
  icon: ElementType | string;
  title: string;
  desc: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  desc: string;
  features: string[];
  popular: boolean;
  cta: string;
}
