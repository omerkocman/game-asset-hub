import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard';
import { StorefrontLayout } from 'src/layouts/storefront';

export const HomePage = lazy(() => import('src/pages/home'));
export const AssetsPage = lazy(() => import('src/pages/assets'));
export const AssetDetailPage = lazy(() => import('src/pages/asset-detail'));
export const CreatorPage = lazy(() => import('src/pages/creator'));
export const AnnouncementsPage = lazy(() => import('src/pages/announcements'));
export const UnitsPage = lazy(() => import('src/pages/units'));
export const AboutPage = lazy(() => import('src/pages/about'));
export const MissionVisionPage = lazy(() => import('src/pages/mission-vision'));
export const ContactPage = lazy(() => import('src/pages/contact'));
export const StatsPage = lazy(() => import('src/pages/stats'));
export const AdminPage = lazy(() => import('src/pages/admin'));
export const ProfilePage = lazy(() => import('src/pages/profile'));
export const SettingsPage = lazy(() => import('src/pages/settings'));
export const MyProductsPage = lazy(() => import('src/pages/my-products'));
export const MyAssetsPage = lazy(() => import('src/pages/my-assets'));
export const SavedAssetsPage = lazy(() => import('src/pages/saved-assets'));
export const ProjectTestPage = lazy(() => import('src/pages/project-test'));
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
      <StorefrontLayout>
        <Suspense fallback={renderFallback()}>
          <Outlet />
        </Suspense>
      </StorefrontLayout>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'assets', element: <AssetsPage /> },
      { path: 'assets/detail/:slug', element: <AssetDetailPage /> },
      { path: 'assets/:category', element: <AssetsPage /> },
      { path: 'creators/:slug', element: <CreatorPage /> },
      { path: 'announcements', element: <AnnouncementsPage /> },
      { path: 'units', element: <UnitsPage /> },
      { path: 'units/:slug', element: <UnitsPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'mission-vision', element: <MissionVisionPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'my-products', element: <MyProductsPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'my-assets', element: <MyAssetsPage /> },
      { path: 'saved-assets', element: <SavedAssetsPage /> },
      { path: 'proje-testi', element: <ProjectTestPage /> },
    ],
  },
  {
    path: 'admin',
    element: (
      <DashboardLayout>
        <Suspense fallback={renderFallback()}>
          <AdminPage />
        </Suspense>
      </DashboardLayout>
    ),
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
