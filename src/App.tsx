import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/layout/Layout';
import { BackToTop } from './components/shared/BackToTop';
import { BuildCreator } from './components/shared/BuildCreator';
import { HomePage } from './pages/HomePage';
import { EquipmentDetailPage } from './pages/EquipmentDetailPage';
import { SearchPage } from './pages/SearchPage';
import { ProfilePage } from './pages/ProfilePage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/equipment/:id" element={<EquipmentDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/profile/:username" element={<ProfilePage />} />
          </Routes>
          <BackToTop />
          <BuildCreator />
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
