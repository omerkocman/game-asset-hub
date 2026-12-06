import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard';

export const HomePage = lazy(() => import('src/pages/home'));
export const AssetsPage = lazy(() => import('src/pages/assets'));
export const AssetDetailPage = lazy(() => import('src/pages/asset-detail'));
export const AnnouncementsPage = lazy(() => import('src/pages/announcements'));
export const UnitsPage = lazy(() => import('src/pages/units'));
export const AboutPage = lazy(() => import('src/pages/about'));
export const MissionVisionPage = lazy(() => import('src/pages/mission-vision'));
export const ContactPage = lazy(() => import('src/pages/contact'));
export const StatsPage = lazy(() => import('src/pages/stats'));
export const AdminPage = lazy(() => import('src/pages/admin'));
export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  {
    element: (
      <DashboardLayout>
        <Suspense fallback={renderFallback()}>
          <Outlet />
        </Suspense>
      </DashboardLayout>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'assets', element: <AssetsPage /> },
      { path: 'assets/detail/:slug', element: <AssetDetailPage /> },
      { path: 'assets/:category', element: <AssetsPage /> },
      { path: 'announcements', element: <AnnouncementsPage /> },
      { path: 'units', element: <UnitsPage /> },
      { path: 'units/:slug', element: <UnitsPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'mission-vision', element: <MissionVisionPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
  {
    path: 'sign-in',
    element: (
      <AuthLayout>
        <SignInPage />
      </AuthLayout>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];
