import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { FeedPage } from './features/feed/FeedPage';
import { EquipmentPage } from './features/equipment/EquipmentPage';
import { SearchPage } from './features/search/SearchPage';
import { ProfilePage } from './features/profile/ProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <FeedPage /> },
      { path: 'equipment/:id', element: <EquipmentPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'profile/:username', element: <ProfilePage /> },
    ],
  },
]);
