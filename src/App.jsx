import { LanguageProvider } from './i18n/LanguageContext';
import Hero from './components/Hero';
import HarbourSection from './components/harbour/HarbourSection';
import YardByYear from './components/YardByYear';
import KeyFigureStamps from './components/KeyFigureStamps';
import PassengerSeats from './components/PassengerSeats';

/**
 * The whole page, top to bottom. The site's own header and footer are not part
 * of this project; they are added around it on the live site.
 */
export default function App() {
  return (
    // 'en' for the English page, 'ar' for the Arabic page (right-to-left).
    <LanguageProvider lang="en">
      <Hero />
      <main>
        <HarbourSection />
        <YardByYear />
        <KeyFigureStamps />
        <PassengerSeats />
      </main>
    </LanguageProvider>
  );
}
