import React from 'react';
import { motion } from 'framer-motion';
import { Check, Award, Clock, Users, Smile } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: "Expert Pediatric Dentists",
    description: "Our team specializes exclusively in children's dental care with years of experience."
  },
  {
    icon: Smile,
    title: "Child-Friendly Environment",
    description: "Colorful, fun clinic design with toys and games to make visits enjoyable."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Convenient appointment times including weekends to fit your family's schedule."
  },
  {
    icon: Users,
    title: "Family-Centered Care",
    description: "We educate and involve parents in their child's oral health journey."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-3 mb-6">
              Making Dental Visits a Happy Experience
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              At Klips N Kids, we understand that a positive dental experience in childhood sets the foundation 
              for lifelong oral health. That's why we've created a unique approach that combines clinical 
              excellence with a nurturing, fun atmosphere.
            </p>
            
            <div className="space-y-4">
              {['Painless, gentle procedures', 'Latest dental technology', 'Affordable treatment plans', 'Emergency services available'].map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-teal-600" />
                  </div>
                  <span className="text-slate-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-100 border border-slate-100 hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}