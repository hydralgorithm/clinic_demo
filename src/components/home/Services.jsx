import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Sparkles, 
  Shield, 
  Smile, 
  Heart,
  Zap,
  Baby,
  AlertCircle
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: "General Check-up",
    description: "Comprehensive dental examinations to ensure your child's oral health is on track.",
    color: "from-teal-500 to-cyan-500"
  },
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    description: "Professional cleaning to remove plaque and keep those little teeth sparkling.",
    color: "from-cyan-500 to-blue-500"
  },
  {
    icon: Shield,
    title: "Dental Sealants",
    description: "Protective coatings for molars to prevent cavities and decay.",
    color: "from-teal-600 to-emerald-500"
  },
  {
    icon: Smile,
    title: "Orthodontics",
    description: "Braces and aligners for perfectly aligned, confident smiles.",
    color: "from-violet-500 to-purple-500"
  },
  {
    icon: Heart,
    title: "Cavity Treatment",
    description: "Gentle, pain-free fillings using the latest techniques and materials.",
    color: "from-rose-500 to-pink-500"
  },
  {
    icon: Zap,
    title: "Fluoride Treatment",
    description: "Strengthening enamel to protect against tooth decay.",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Baby,
    title: "Infant Oral Care",
    description: "Early dental care guidance for babies and toddlers.",
    color: "from-pink-500 to-rose-400"
  },
  {
    icon: AlertCircle,
    title: "Emergency Care",
    description: "Immediate attention for dental emergencies and urgent issues.",
    color: "from-red-500 to-rose-500"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-50/50 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-teal-600 font-semibold text-sm sm:text-base uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mt-3 mb-4">
            Complete Dental Care for Kids
          </h2>
          <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed">
            From routine check-ups to specialized treatments, we provide comprehensive pediatric dental services in a child-friendly environment.
          </p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 sm:p-7 md:p-8 h-full border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all duration-300 hover:-translate-y-1">
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm sm:text-base md:text-lg leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}