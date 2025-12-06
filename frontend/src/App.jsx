import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdminEnquiries from './pages/AdminEnquiries';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/enquiries" element={<AdminEnquiries />} />
      </Routes>
    </Router>
  );
}

export default App;