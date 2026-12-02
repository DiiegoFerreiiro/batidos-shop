import { Route, Routes } from 'react-router-dom';

export default function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<h1>Inicio</h1>} />
        </Routes>
      </main>
    </>
  );
}