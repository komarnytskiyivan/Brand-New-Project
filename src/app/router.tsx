import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ProtectedRoute } from '@/auth';
import { CrmLayout } from '@/crm/layouts/CrmLayout';
import Home from '@/pages/home/home';
import Login from '@/pages/login/login';
import Register from '@/pages/register/register';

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
          path: 'features',
          lazy: lazyPage(() => import('@/pages/features/features')),
        },
        {
          path: 'pricing',
          lazy: lazyPage(() => import('@/pages/pricing/pricing')),
        },
      ],
    },
    { path: 'login', element: <Login /> },
    { path: 'register', element: <Register /> },
    {
      element: <ProtectedRoute />,
      children: [
        {
          element: <Layout />,
          children: [
            {
              path: 'dashboard',
              lazy: lazyPage(() => import('@/pages/dashboard/dashboard')),
            },
          ],
        },
        {
          path: 'crm',
          element: <CrmLayout />,
          children: [
            {
              index: true,
              lazy: lazyPage(() => import('@/crm/pages/CrmOverview')),
            },
            {
              path: 'contacts',
              lazy: lazyPage(() => import('@/crm/pages/ContactsPage')),
            },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
);
