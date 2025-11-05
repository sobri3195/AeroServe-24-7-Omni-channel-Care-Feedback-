import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import Layout from './components/Layout';
import Login from './pages/Login';
import Inbox from './pages/Inbox';
import TicketDetail from './pages/TicketDetail';
import Contacts from './pages/Contacts';
import KnowledgeBase from './pages/KnowledgeBase';
import Surveys from './pages/Surveys';
import Reports from './pages/Reports';
import Routing from './pages/Routing';
import Quality from './pages/Quality';
import Admin from './pages/Admin';

function App() {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/inbox" /> : <Login />} />
        <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route path="/" element={<Navigate to="/inbox" />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/ticket/:id" element={<TicketDetail />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/kb" element={<KnowledgeBase />} />
          <Route path="/surveys" element={<Surveys />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/routing" element={<Routing />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
