import type { FeatureItem, NavLink, PricingPlan } from '@/types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Dashboard', href: '/dashboard' },
];

export const BRAND = {
  name: 'Aether',
  tagline: 'Build what matters. Ship faster.',
  email: 'hello@aether.dev',
} as const;

export const FEATURES: FeatureItem[] = [
  {
    icon: 'Zap',
    title: 'Instant deploys',
    desc: 'Push to production in seconds with zero-config CI/CD and global edge delivery.',
  },
  {
    icon: 'Layers',
    title: 'Modular design',
    desc: 'Composable building blocks that adapt to your workflow, not the other way around.',
  },
  {
    icon: 'Cpu',
    title: 'AI-native infrastructure',
    desc: 'Smart autoscaling and predictive capacity planning powered by machine learning.',
  },
  {
    icon: 'Globe',
    title: 'Global edge network',
    desc: 'Your content served from 300+ points of presence with sub-50ms latency worldwide.',
  },
  {
    icon: 'Activity',
    title: 'Real-time insights',
    desc: 'Live analytics and observability so you know exactly how your app performs.',
  },
  {
    icon: 'Shield',
    title: 'Security by default',
    desc: 'SOC2 Type II compliance, end-to-end encryption, and automated threat detection.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    desc: 'For hobbyists and side projects.',
    features: ['5 projects', '10GB bandwidth', 'Community support', 'Basic analytics'],
    popular: false,
    cta: 'Get started',
  },
  {
    name: 'Pro',
    price: '$29',
    desc: 'For growing teams and startups.',
    features: [
      'Unlimited projects',
      '100GB bandwidth',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
    ],
    popular: true,
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise',
    price: '$99',
    desc: 'For scale and compliance needs.',
    features: [
      'Everything in Pro',
      'Unlimited bandwidth',
      'Dedicated support',
      'SOC2 compliance',
      'SSO & RBAC',
      'SLA guarantee',
    ],
    popular: false,
    cta: 'Contact sales',
  },
];
