import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/auth/login';
import Dashboard from './pages/admin/dashboard';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App;
