import { createBrowserRouter } from 'react-router';
import { Splash } from './screens/Splash';
import { SignIn } from './screens/SignIn';
import { SignUp } from './screens/SignUp';
import { ForgotPassword } from './screens/ForgotPassword';
import { Layout } from './screens/Layout';
import { Home } from './screens/Home';
import { Explore } from './screens/Explore';
import { CreatePost } from './screens/CreatePost';
import { Notifications } from './screens/Notifications';
import { Profile } from './screens/Profile';
import { EditProfile } from './screens/EditProfile';
import { PrivacySettings } from './screens/PrivacySettings';
import { BlockedAccounts } from './screens/BlockedAccounts';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Splash />,
  },
  {
    path: '/signin',
    element: <SignIn />,
  },
  {
    path: '/signup',
    element: <SignUp />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'explore',
        element: <Explore />,
      },
      {
        path: 'create',
        element: <CreatePost />,
      },
      {
        path: 'notifications',
        element: <Notifications />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'edit-profile',
        element: <EditProfile />,
      },
      {
        path: 'privacy-settings',
        element: <PrivacySettings />,
      },
      {
        path: 'blocked-accounts',
        element: <BlockedAccounts />,
      },
    ],
  },
]);
