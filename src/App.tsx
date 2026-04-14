import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Pilha } from './pages/pilha';
import { Fila } from './pages/Fila';
import { Lista } from './pages/Lista';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ marginTop: '100px', padding: '20px' }}>
        <Routes>
          <Route path="/pilha" element={<Pilha />} />
          <Route path="/fila" element={<Fila />} />
          <Route path="/lista" element={<Lista />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
