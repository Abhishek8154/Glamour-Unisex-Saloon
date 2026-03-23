import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="inline-block font-serif text-2xl font-bold tracking-wider text-white">
              GLAMOUR
              <span className="block text-xs font-sans tracking-[0.2em] font-light text-gold-500 mt-1">UNISEX SALOON</span>
            </a>
            <p className="text-sm font-light leading-relaxed text-stone-400">
              Premium salon experience in Bhopal. We provide professional hair, beauty, and grooming services for men and women in a luxurious environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 font-light text-sm">
              <li><a href="#home" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold-500 transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold-500 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Our Services</h4>
            <ul className="space-y-3 font-light text-sm">
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Hair Cutting & Styling</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Hair Coloring</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Beard Grooming</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Facials & Skin Care</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Bridal Makeup</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Manicure & Pedicure</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4 font-light text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span>Near Adhaar Hospital, Near New Bhanpur R.O.B, Opposite A2 Car For Sale, Karond, Bhopal, MP 462038</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span>+91 70495 03972</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span>info@glamoursaloon.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-stone-800 text-center text-sm font-light text-stone-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Glamour Unisex Saloon. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Premium Salon Experience in Bhopal</p>
        </div>
      </div>
    </footer>
  );
}
