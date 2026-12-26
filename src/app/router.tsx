import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout';
import Home from '@/pages/home/home';

const lazyPage = (loader: () => Promise<{ default: ComponentType }>) => async () => {
  const mod = await loader();
  return { Component: mod.default };
};

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: 'about',
          lazy: lazyPage(() => import('@/pages/about/about')),
        },
        {
          path: 'contact',
          lazy: lazyPage(() => import('@/pages/contact/contact')),
        },
        {
          path: 'dashboard',
          lazy: () => import('@/pages/dashboard/dashboard').then((m) => ({ Component: m.default })),
        },
        {
          path: 'features',
          lazy: lazyPage(() => import('@/pages/features/features')),
        },
        {
          path: 'pricing',
          lazy: lazyPage(() => import('@/pages/pricing/pricing')),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
);
