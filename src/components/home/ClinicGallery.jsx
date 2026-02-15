import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/beda524b9_image_2026-02-07_230921770.png",
    alt: "Child-friendly treatment room with colorful equipment",
    span: "col-span-2 row-span-2"
  },
  {
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/5eee56eda_image_2026-02-07_230909006.png",
    alt: "Doctor treating patient",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/a077458f0_image_2026-02-07_230935333.png",
    alt: "Reception area",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/2c508eb4b_image_2026-02-07_230952561.png",
    alt: "Clinic exterior at night",
    span: "col-span-2 row-span-1"
  }
];

export default function ClinicGallery() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-teal-600 font-semibold text-sm sm:text-base uppercase tracking-wider">Our Clinic</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mt-3 mb-4">
            Take a Look Inside
          </h2>
          <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed">
            Our modern, child-friendly facility is designed to make dental visits comfortable and fun for kids.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${image.span} overflow-hidden rounded-2xl shadow-lg group`}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}