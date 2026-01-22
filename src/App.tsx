/**
 * Main App component with React Router setup
 * Includes global layout components and route definitions
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Navbar } from '@/components/layout/Navbar';
import { BottomNav } from '@/components/layout/BottomNav';
import { BackToTop } from '@/components/layout/BackToTop';
import { BuildCreator } from '@/components/common/BuildCreator';
import { HomePage } from '@/pages/HomePage';
import { EquipmentDetailPage } from '@/pages/EquipmentDetailPage';
import { SearchPage } from '@/pages/SearchPage';
import { ProfilePage } from '@/pages/ProfilePage';

function App() {
  return (
    <TooltipProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          {/* Top Navigation */}
          <Navbar />

          {/* Main Content */}
          <main className="pb-16 md:pb-0">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/equipment/:id" element={<EquipmentDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/profile/:username" element={<ProfilePage />} />
            </Routes>
          </main>

          {/* Mobile Bottom Navigation */}
          <BottomNav />

          {/* Desktop Back to Top Button */}
          <BackToTop />

          {/* Global Build Creator Modal */}
          <BuildCreator />
        </div>
      </Router>
    </TooltipProvider>
  );
}

export default App;
