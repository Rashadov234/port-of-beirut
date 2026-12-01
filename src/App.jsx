import { LanguageProvider } from './i18n/LanguageContext';
import SiteHeader from './components/SiteHeader';
import Hero from './components/Hero';
import HarbourSection from './components/harbour/HarbourSection';
import YardByYear from './components/YardByYear';
import KeyFigureStamps from './components/KeyFigureStamps';
import PassengerSeats from './components/PassengerSeats';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <SiteHeader />
      <Hero />
      <main>
        <HarbourSection />
        <YardByYear />
        <KeyFigureStamps />
        <PassengerSeats />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
