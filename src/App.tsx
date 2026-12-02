import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<h1>Inicio</h1>} />
        </Routes>
      </main>
    </>
  );
}