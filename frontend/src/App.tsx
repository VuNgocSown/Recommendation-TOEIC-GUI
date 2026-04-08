import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Learning from './pages/Learning';
import Leaderboard from './pages/Leaderboard';
import Admin from './pages/Admin';
import Onboarding from './pages/Onboarding';
import Register from './pages/Register';
import Login from './pages/Login';
import CompleteProfile from './pages/CompleteProfile';
import PracticeTest from './pages/PracticeTest';
import MainLayout from './components/layout/MainLayout';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/practice-test" element={<PracticeTest />} />
        
        <Route path="/*" element={
          <MainLayout>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/learning" element={<Learning />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/profile" element={<CompleteProfile />} />
            </Routes>
          </MainLayout>
        } />
      </Routes>
    </BrowserRouter>
  </UserProvider>
  );
}

export default App;
