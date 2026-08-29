import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import BookingModal from './components/BookingModal';

import Home from './pages/Home';
import AboutDoctor from './pages/AboutDoctor';
import Treatments from './pages/Treatments';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import DoshaQuiz from './pages/DoshaQuiz';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTreatmentForBooking, setSelectedTreatmentForBooking] = useState(null);
  const [selectedTreatmentIdForExplore, setSelectedTreatmentIdForExplore] = useState(null);
  const [activeBlogPost, setActiveBlogPost] = useState(null);

  const handleOpenBooking = (treatment = null) => {
    setSelectedTreatmentForBooking(treatment);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedTreatmentForBooking(null);
  };

  const handleSelectTreatmentToExplore = (treatment) => {
    setSelectedTreatmentIdForExplore(treatment.id);
  };

  const handleReadArticle = (post) => {
    setActiveBlogPost(post);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-ayurveda-ivory selection:bg-ayurveda-saffron/30 selection:text-ayurveda-brown">
      
      {/* Sticky Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={(page) => {
          setCurrentPage(page);
          if (page !== 'blog') setActiveBlogPost(null);
        }}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <Home
            setCurrentPage={(page) => {
              setCurrentPage(page);
              if (page !== 'blog') setActiveBlogPost(null);
            }}
            onOpenBooking={handleOpenBooking}
            onSelectTreatment={handleSelectTreatmentToExplore}
            onReadArticle={handleReadArticle}
          />
        )}

        {currentPage === 'about' && (
          <AboutDoctor onOpenBooking={handleOpenBooking} />
        )}

        {currentPage === 'treatments' && (
          <Treatments
            onOpenBooking={handleOpenBooking}
            selectedTreatmentId={selectedTreatmentIdForExplore}
          />
        )}

        {currentPage === 'testimonials' && (
          <Testimonials onOpenBooking={handleOpenBooking} />
        )}

        {currentPage === 'blog' && (
          <Blog
            activePost={activeBlogPost}
            setActivePost={setActiveBlogPost}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'dosha-quiz' && (
          <DoshaQuiz onOpenBooking={handleOpenBooking} />
        )}

        {currentPage === 'contact' && (
          <Contact onOpenBooking={handleOpenBooking} />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentPage={(page) => {
          setCurrentPage(page);
          if (page !== 'blog') setActiveBlogPost(null);
        }}
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Buttons (WhatsApp & Quick Call) */}
      <FloatingButtons onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedTreatment={selectedTreatmentForBooking}
      />

    </div>
  );
}
