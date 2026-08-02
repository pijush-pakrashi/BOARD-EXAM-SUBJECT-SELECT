import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import StudentRegistration from './pages/StudentRegistration';
import SchoolRegistration from './pages/SchoolRegistration';
import AdmissionResult from './pages/AdmissionResult';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<StudentRegistration />} />
          <Route path="/school/register" element={<SchoolRegistration />} />
          <Route path="/admission/:id" element={<AdmissionResult />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
