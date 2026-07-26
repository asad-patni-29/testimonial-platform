import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/routes/ProtectedRoute';
import NotFound from './pages/NotFound/NotFound';

const SubmissionForm = lazy(() => import('./pages/SubmissionForm/SubmissionForm'));
const PublicWall = lazy(() => import('./pages/PublicWall/PublicWall'));
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'));
const Login = lazy(() => import('./pages/auth/Login/Login'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <SubmissionForm />,
      },
      {
        path: 'wall',
        element: <PublicWall />,
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
