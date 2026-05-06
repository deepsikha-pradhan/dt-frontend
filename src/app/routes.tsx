import { createBrowserRouter } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { WelcomeScreen } from './pages/WelcomeScreen';
import { SwipeScreen } from './pages/SwipeScreen';
import { DiscoverScreen } from './pages/DiscoverScreen';
import { MatchesScreen } from './pages/MatchesScreen';
import { ChatScreen } from './pages/ChatScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { ProjectsScreen } from './pages/ProjectsScreen';
import { NotificationsScreen } from './pages/NotificationsScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { LoginScreen } from './pages/LoginScreen';
import { OnboardingScreen } from './pages/OnboardingScreen';
import { NotFoundScreen } from './pages/NotFoundScreen';

export const router = createBrowserRouter([
  {
    path: '/welcome',
    element: <WelcomeScreen />
  },
  {
    path: '/login',
    element: <LoginScreen />
  },
  {
    path: '/onboarding',
    element: <OnboardingScreen />
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <SwipeScreen /> },
      { path: 'discover', element: <DiscoverScreen /> },
      { path: 'matches', element: <MatchesScreen /> },
      { path: 'chat/:id', element: <ChatScreen /> },
      { path: 'profile/:id', element: <ProfileScreen /> },
      { path: 'projects', element: <ProjectsScreen /> },
      { path: 'notifications', element: <NotificationsScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      { path: '*', element: <NotFoundScreen /> }
    ]
  }
]);