import { Routes, Route, BrowserRouter } from 'react-router-dom';
import SignupPage from './features/auth/SignupPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  );
}
