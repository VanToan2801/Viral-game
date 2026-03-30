import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { IQGame } from './pages/IQGame';
import { BossGame } from './pages/BossGame';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/iq" element={<IQGame />} />
      <Route path="/boss" element={<BossGame />} />
    </Routes>
  );
}

export default App;
