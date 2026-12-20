import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DemoAds from './pages/DemoAds';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo-ads" element={<DemoAds />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
