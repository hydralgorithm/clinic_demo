import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Klips N Kids Dental Clinic", "2nd Floor, City Centre Mall", "Hampankatta, Mangalore - 575001", "Karnataka, India"]
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 99016 58407", "+91 824 244 0400"]
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@klipsnkids.com", "appointments@klipsnkids.com"]
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Fri: 9:00 AM - 7:00 PM", "Saturday: 9:00 AM - 5:00 PM", "Sunday: 10:00 AM - 2:00 PM"]
  }
];

export default function LocationSection() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-teal-600 font-semibold text-sm sm:text-base uppercase tracking-wider">Find Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mt-3 mb-4">
            Visit Our Clinic
          </h2>
          <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed">
            Conveniently located in the heart of Mangalore, easily accessible from all parts of the city.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl p-6"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="font-semibold text-base sm:text-lg text-slate-800 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-slate-600 text-sm sm:text-base">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="sm:col-span-2"
            >
              <a 
                href="https://www.google.com/maps/search/dental+clinic+hampankatta+mangalore" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 rounded-xl h-14 text-white font-medium transition-colors"
              >
                <Navigation className="w-5 h-5 mr-2" />
                Get Directions on Google Maps
              </a>
            </motion.div>
          </motion.div>
          
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl p-3">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.5741!2d74.8432!3d12.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUyJzExLjMiTiA3NMKwNTAnMzUuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Klips N Kids Dental Clinic Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
            
            {/* Location Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full px-6 py-3 shadow-lg flex items-center gap-3">
              <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse" />
              <span className="font-medium text-slate-700">Hampankatta, Mangalore</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}