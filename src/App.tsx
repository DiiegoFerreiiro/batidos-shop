import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<h1>Inicio</h1>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}