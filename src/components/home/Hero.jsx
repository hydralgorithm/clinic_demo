import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onBookAppointment }) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-coral-200/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-100/20 rounded-full blur-3xl" />
      
      {/* Floating Elements */}
      <motion.div 
        className="absolute top-32 right-[20%] text-teal-400"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="w-8 h-8" />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 left-[15%] text-rose-400"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="w-6 h-6" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] mb-6">
              <span className="text-slate-800">Healthy Smiles</span>
              <br />
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Start Here
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              At Klips N Kids Dental Clinic, we make dental visits fun and stress-free for children. 
              Expert care in a warm, friendly environment designed just for little ones.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                onClick={onBookAppointment}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg md:text-xl rounded-full shadow-lg shadow-teal-200 transition-all hover:shadow-xl hover:shadow-teal-300"
              >
                Book Appointment
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-slate-300 text-slate-700 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg md:text-xl rounded-full hover:bg-slate-50"
                asChild
              >
                <a href="tel:+919901658407">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Us
                </a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 sm:gap-8">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-600">15+</div>
                <div className="text-sm sm:text-base md:text-lg text-slate-500 mt-1">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-slate-200" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-600">10K+</div>
                <div className="text-sm sm:text-base md:text-lg text-slate-500 mt-1">Happy Kids</div>
              </div>
              <div className="w-px h-12 bg-slate-200" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-600">4.9</div>
                <div className="text-sm sm:text-base md:text-lg text-slate-500 mt-1">Rating</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-[3rem] rotate-6 opacity-20" />
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-[3rem] -rotate-3 opacity-10" />
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698776b476b18bab6f899445/beda524b9_image_2026-02-07_230921770.png"
                alt="Klips N Kids Dental Clinic - Child-friendly treatment room"
                className="relative w-full h-full object-cover rounded-[3rem] shadow-2xl"
              />
              
              {/* Floating Card */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-base md:text-lg text-slate-800">Pain-Free</div>
                  <div className="text-sm md:text-base text-slate-500">Gentle Care</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}