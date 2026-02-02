import React from 'react';
import { HashRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { BottomTabBar } from './components/BottomTabBar';

// Screens
import { JourneyHome } from './pages/JourneyHome';
import { BaselineIntro } from './pages/BaselineIntro';
import { BaselineResult } from './pages/BaselineResult';
import { ScenarioSelect } from './pages/ScenarioSelect';
import { PersonaSelect } from './pages/PersonaSelect';
import { RecordingScreen } from './pages/RecordingScreen';
import { ReportScreen } from './pages/ReportScreen';
import { RecordingsList } from './pages/RecordingsList';
import { LibraryHome } from './pages/LibraryHome';

const Layout: React.FC = () => {
  return (
    <div className="max-w-md mx-auto relative bg-white dark:bg-[#121212] min-h-screen shadow-2xl overflow-hidden">
      <Outlet />
      <BottomTabBar />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/journey/home" replace />} />
          
          <Route element={<Layout />}>
            {/* Journey Tab */}
            <Route path="/journey/home" element={<JourneyHome />} />
            
            {/* Journey Sub-flows (technically could be outside layout if they hide tab bar, but keeping consistent per prompt) */}
            <Route path="/journey/baseline/intro" element={<BaselineIntro />} />
            <Route path="/journey/baseline/result" element={<BaselineResult />} />

            {/* Practice Tab Flow */}
            <Route path="/practice/scenario" element={<ScenarioSelect />} />
            <Route path="/practice/persona" element={<PersonaSelect />} />
            <Route path="/practice/recording" element={<RecordingScreen />} />
            <Route path="/practice/report" element={<ReportScreen />} />

            {/* Library Tab */}
            <Route path="/library/home" element={<LibraryHome />} />

            {/* Me Tab */}
            <Route path="/me/recordings" element={<RecordingsList />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
