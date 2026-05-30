import { Routes, Route } from 'react-router-dom';
import Layout from './components/layouts/Layout.jsx';
import Intro from './pages/Intro.jsx';
import Sets from './pages/Sets.jsx';
import Parts from './pages/Parts.jsx';
import PartsIndex from './pages/PartsIndex.jsx';
import Help from './pages/Help.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Intro />} />
        <Route path="sets" element={<Sets />} />
        <Route path="parts" element={<PartsIndex />} />
        <Route path="parts/:setId" element={<Parts />} />
        <Route path="help" element={<Help />} />
      </Route>
    </Routes>
  );
}
