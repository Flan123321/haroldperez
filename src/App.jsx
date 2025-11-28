import { useState } from 'react';
import HeroSection from './components/HeroSection';
import ServicesGrid from './components/ServicesGrid';
import BookingModal from './components/BookingModal';
import PortfolioGallery from './components/PortfolioGallery';
import ReviewsCarousel from './components/ReviewsCarousel';
import Footer from './components/Footer';
// import PolicySection from './components/PolicySection';
import StickyMobileCTA from './components/StickyMobileCTA';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleBookingClick = () => {
    // Scroll to services section
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-barber-dark">
      <HeroSection onBookingClick={handleBookingClick} />

      <div id="services">
        <ServicesGrid onServiceSelect={handleServiceSelect} />
      </div>

      <PortfolioGallery />

      <ReviewsCarousel />

      {/* <PolicySection /> */}


      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedService={selectedService}
      />

      <StickyMobileCTA onClick={handleBookingClick} />

      <Footer />
    </div>
  );
}

export default App;
