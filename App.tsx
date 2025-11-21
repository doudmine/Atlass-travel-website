
import React from 'react';
import { LanguageProvider } from './LanguageContext';
import { RouterProvider, useRouter } from './components/Router';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Agadir from './pages/Agadir';
import Taghazout from './pages/Taghazout';
import Tours from './pages/Tours';
import About from './pages/About';
import Book from './pages/Book';
import TourDetails from './pages/TourDetails';

const PageRenderer: React.FC = () => {
  const { route } = useRouter();

  switch (route) {
    case 'home':
      return <Home />;
    case 'agadir':
      return <Agadir />;
    case 'taghazout':
      return <Taghazout />;
    case 'tours':
      return <Tours />;
    case 'about':
      return <About />;
    case 'book':
      return <Book />;
    case 'tour-details':
      return <TourDetails />;
    default:
      return <Home />;
  }
};

function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <div className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 flex flex-col">
          <Header />
          <main className="flex-grow">
            <PageRenderer />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </LanguageProvider>
  );
}

export default App;
