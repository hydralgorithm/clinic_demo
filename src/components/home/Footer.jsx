import React from 'react';
import { Heart, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/9e063d312_image_2026-02-07_230755225.png"
              alt="Klips N Kids Logo"
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-6 max-w-md">
              Mangalore's trusted multi-speciality dental clinic dedicated to creating healthy, 
              beautiful smiles for the whole family in a caring environment.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors"
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg sm:text-xl mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'About Us', 'Book Appointment', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-slate-400 text-sm sm:text-base hover:text-teal-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg sm:text-xl mb-4">Our Services</h4>
            <ul className="space-y-3">
              {['General Check-up', 'Teeth Cleaning', 'Orthodontics', 'Dental Sealants', 'Emergency Care'].map(service => (
                <li key={service}>
                  <a href="#services" className="text-slate-400 text-sm sm:text-base hover:text-teal-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm sm:text-base">
            © {new Date().getFullYear()} Klips N Kids Dental Clinic. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm sm:text-base flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> in Mangalore
          </p>
        </div>
      </div>
    </footer>
  );
}