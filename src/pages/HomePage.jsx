import React from 'react';
import Hero from '../components/Hero';
import TransformationSlider from '../components/TransformationSlider';
import ServicesSection from '../components/ServicesSection';
import VideoReelsSection from '../components/VideoReelsSection';
import GallerySection from '../components/GallerySection';
import ReviewsSection from '../components/ReviewsSection';
import FaqSection from '../components/FaqSection';
import ContactMapSection from '../components/ContactMapSection';
import { useNavigate } from 'react-router-dom';

export default function HomePage({ lang, openOfficeTourModal }) {
  const navigate = useNavigate();

  const openBooking = () => navigate('/booking');

  const openBookingWithService = (service) => {
    navigate('/booking', { state: { selectedService: service } });
  };

  return (
    <>
      <Hero
        lang={lang}
        openBooking={openBooking}
        openOfficeTourModal={openOfficeTourModal}
      />

      <TransformationSlider
        lang={lang}
      />

      {/* Services Section with 4 Featured Limit on Homepage */}
      <ServicesSection
        lang={lang}
        openBookingWithService={openBookingWithService}
        limit={4}
        showViewAllBtn={true}
      />

      <VideoReelsSection
        lang={lang}
        openOfficeTourModal={openOfficeTourModal}
      />

      <GallerySection
        lang={lang}
        openBooking={openBooking}
      />

      {/* Reviews Section with 4 Featured Limit on Homepage */}
      <ReviewsSection
        lang={lang}
        limit={4}
        showViewAllBtn={true}
      />

      <FaqSection
        lang={lang}
      />

      <ContactMapSection
        lang={lang}
        openBooking={openBooking}
      />
    </>
  );
}
