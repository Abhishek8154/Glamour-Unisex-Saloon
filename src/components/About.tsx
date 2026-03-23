import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80"
                alt="Stylist working on client"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-stone-200/50 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h4 className="text-gold-500 font-sans tracking-[0.2em] font-medium text-sm uppercase mb-4">
              About Glamour
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 leading-tight">
              A Trusted Name in Beauty & Grooming
            </h2>
            <div className="w-20 h-1 bg-gold-500 mb-8" />
            
            <p className="text-lg text-stone-600 font-light leading-relaxed mb-6">
              Welcome to <strong className="font-medium text-stone-800">Glamour Unisex Saloon</strong>, Bhopal's premier destination for luxury hair, beauty, and grooming services. Located conveniently near Adhaar Hospital in Karond, we are dedicated to providing a premium salon experience for both men and women.
            </p>
            
            <p className="text-lg text-stone-600 font-light leading-relaxed mb-8">
              Our team of highly experienced stylists and beauty experts use top-tier products and modern techniques to ensure you look and feel your absolute best. Whether you need a fresh haircut, a relaxing hair spa, flawless bridal makeup, or professional beard grooming, we tailor every service to your unique style and needs.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h3 className="text-3xl font-serif text-stone-900 mb-2">10+</h3>
                <p className="text-sm text-stone-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif text-stone-900 mb-2">5k+</h3>
                <p className="text-sm text-stone-500 uppercase tracking-wider">Happy Clients</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-stone-900 text-white font-medium tracking-wider hover:bg-gold-500 transition-colors duration-300 self-start"
            >
              VISIT US TODAY
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
