import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Home from './pages/Home';
import Owner from './pages/Owner';

// ProtectedRoute component to guard routes
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* หน้าแรกสุดจะเป็น Login */}
        <Route path="/" element={<Login />} />
        
        {/* หน้าหลังจาก Login สำเร็จ (Protected) */}
        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <Navbar />
              <Home />
            </ProtectedRoute>
          } 
        />
        
        {/* หน้า Owner (Protected) */}
        <Route 
          path="/owner" 
          element={
            <ProtectedRoute>
              <Navbar />
              <Owner />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;