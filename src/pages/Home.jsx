import React from 'react';
import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import ClinicGallery from '@/components/home/ClinicGallery';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import AppointmentForm from '@/components/home/AppointmentForm';
import LocationSection from '@/components/home/LocationSection';
import Footer from '@/components/home/Footer';

export default function Home() {
  const scrollToAppointment = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Hero onBookAppointment={scrollToAppointment} />
      <Services />
      <ClinicGallery />
      <WhyChooseUs />
      <Testimonials />
      <AppointmentForm id="appointment" />
      <LocationSection />
      <Footer />
    </div>
  );
}