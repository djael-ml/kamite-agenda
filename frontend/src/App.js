import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Agenda from './pages/Agenda';
import Sync from './pages/Sync';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/sync" element={<Sync />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
