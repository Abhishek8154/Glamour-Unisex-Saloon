import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Palette, Sparkles, User, Droplets, Heart, Crown, Star } from 'lucide-react';

const services = [
  {
    title: 'Hair Cutting & Styling',
    description: 'Precision cuts and modern styling tailored to your face shape and lifestyle.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Hair Coloring',
    description: 'From subtle highlights to bold transformations using premium color products.',
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Hair Spa',
    description: 'Deep conditioning treatments to restore health, shine, and vitality to your hair.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Beard Grooming',
    description: 'Expert trimming, shaping, and conditioning for the modern gentleman.',
    icon: User,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Facials & Skin Care',
    description: 'Rejuvenating treatments customized for your specific skin type and concerns.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Manicure & Pedicure',
    description: 'Luxurious nail care services for perfectly groomed hands and feet.',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless, long-lasting makeup to make you look stunning on your special day.',
    icon: Crown,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Party Makeup',
    description: 'Glamorous looks for events, parties, and special occasions.',
    icon: Star,
    image: 'https://images.unsplash.com/photo-1512496015851-a1cbf275512a?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 font-sans tracking-[0.2em] font-medium text-sm uppercase mb-4"
          >
            Our Offerings
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-stone-900 mb-6"
          >
            Premium Salon Services
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-gold-500 mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100 group overflow-hidden flex flex-col"
              >
                <div className="h-48 w-full overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-gold-600" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-serif text-stone-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-stone-500 font-light leading-relaxed text-sm flex-1">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
