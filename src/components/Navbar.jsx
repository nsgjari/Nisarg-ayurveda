import React, { useState, useEffect, useRef } from 'react';
import { 
  Leaf, 
  Menu, 
  X, 
  Calendar, 
  Sparkles, 
  PhoneCall, 
  ChevronDown, 
  Home as HomeIcon, 
  User, 
  Activity, 
  Star, 
  BookOpen, 
  MapPin,
  Check
} from 'lucide-react';
import { doctorProfile } from '../data/mockData';

export default function Navbar({ currentPage, setCurrentPage, onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, desc: 'Clinic overview & philosophy' },
    { id: 'about', label: 'About Doctor', icon: User, desc: 'Dr. Khyati Jariwala profile & bio' },
    { id: 'treatments', label: 'Treatments & Services', icon: Activity, desc: '6 classical Ayurvedic protocols' },
    { id: 'testimonials', label: 'Patient Stories', icon: Star, desc: 'Verified healing transformations' },
    { id: 'blog', label: 'Ayurvedic Blog', icon: BookOpen, desc: 'Ritucharya & home remedies' },
    { id: 'dosha-quiz', label: 'Dosha Quiz', icon: Sparkles, desc: 'Discover your Prakriti body type', isSpecial: true },
    { id: 'contact', label: 'Contact & Map', icon: MapPin, desc: 'Sagrampura clinic directions & hours' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeItem = navItems.find((item) => item.id === currentPage) || navItems[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-ayurveda-terracotta text-ayurveda-ivory py-1.5 px-4 text-xs md:text-sm font-medium text-center flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-4 h-4 text-ayurveda-saffron animate-pulse shrink-0" />
        <span className="truncate sm:text-clip">
          <strong>Monsoon Panchakarma Bookings Open:</strong> Experience authentic cellular detox in Sagrampura, Surat.
        </span>
        <a 
          href={`tel:${doctorProfile.clinic.phone}`} 
          className="hidden md:inline-flex items-center gap-1 underline font-bold hover:text-ayurveda-saffron transition-colors ml-2 shrink-0"
        >
          <PhoneCall className="w-3.5 h-3.5" /> {doctorProfile.clinic.phone}
        </a>
      </div>

      {/* Main Sticky Navbar */}
      <nav className={`transition-all duration-300 px-4 md:px-8 py-3 ${
        isScrolled 
          ? 'bg-[#FAF3E7]/95 backdrop-blur-md shadow-warm border-b border-ayurveda-border py-2.5' 
          : 'bg-[#FAF3E7]/90 backdrop-blur-sm border-b border-ayurveda-border/40'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Brand Logo & Name */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 sm:gap-3 text-left group focus:outline-none min-w-0 flex-1 sm:flex-initial"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-ayurveda-terracotta to-ayurveda-saffron flex items-center justify-center text-ayurveda-ivory shadow-soft group-hover:scale-105 transition-transform shrink-0">
              <Leaf className="w-5 h-5 sm:w-6 sm:h-6 transform -rotate-12" />
            </div>
            <div>
              <div className="font-serif text-base sm:text-lg md:text-xl font-bold tracking-tight text-ayurveda-brown group-hover:text-ayurveda-terracotta transition-colors flex items-center gap-1.5">
                <span className="inline lg:hidden">Nisarg Ayurveda</span><span className="hidden lg:inline">Nisarg Ayurveda - Panchakarma & Garbh Sanskar Center</span>
                <span className="hidden sm:inline-block text-[10px] sm:text-xs font-sans px-1.5 py-0.5 bg-ayurveda-green/10 text-ayurveda-green rounded-full font-semibold">EST. 2010</span>
              </div>
              <div className="text-[11px] sm:text-xs text-ayurveda-muted font-sans tracking-wide">
                By Dr. Khyati Jariwala <span className="hidden sm:inline text-ayurveda-terracotta font-medium">(BAMS Ayurveda)</span>
              </div>
            </div>
          </button>

          {/* Right Controls: Navigation Dropdown + Book Consultation CTA */}
          <div className="flex items-center gap-2 sm:gap-3.5 relative" ref={dropdownRef}>
            
            {/* 1. Explore Pages Dropdown Menu Button */}
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`p-2.5 sm:px-4 sm:py-2.5 rounded-2xl font-bold text-xs sm:text-sm shrink-0 transition-all flex items-center gap-2 border shadow-sm focus:outline-none ${
                dropdownOpen
                  ? 'bg-ayurveda-brown text-ayurveda-ivory border-ayurveda-brown ring-4 ring-ayurveda-brown/20'
                  : 'bg-white hover:bg-ayurveda-cream text-ayurveda-brown border-ayurveda-border hover:border-ayurveda-terracotta'
              }`}
              title="Explore all pages and clinic sections"
            >
              <Menu className="w-4 h-4 text-ayurveda-terracotta shrink-0" />
              <span className="hidden sm:inline">Explore Clinic</span>
              <span className="hidden md:inline-block font-normal text-xs opacity-75">({activeItem.label})</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 shrink-0 ${dropdownOpen ? 'transform rotate-180 text-ayurveda-saffron' : 'text-ayurveda-muted'}`} />
            </button>

            {/* 2. Primary Book Consultation Button (Only item kept directly in menu!) */}
            <button
              onClick={() => {
                setDropdownOpen(false);
                if (onOpenBooking) onOpenBooking();
              }}
              className="bg-gradient-to-r from-ayurveda-terracotta to-[#A8551E] text-ayurveda-ivory px-3 sm:px-6 py-2 sm:py-2.5 rounded-2xl font-bold text-xs sm:text-sm shadow-warm hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shrink-0"
            >
              <Calendar className="w-4 h-4 animate-pulse shrink-0" />
              <span className="hidden sm:inline">Book Consultation</span><span className="inline sm:hidden">Book</span>
            </button>

            {/* Dropdown Menu List Card */}
            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-3 w-[calc(100vw-2rem)] sm:w-96 max-w-[360px] sm:max-w-none bg-white/95 backdrop-blur-xl rounded-3xl border-2 border-ayurveda-terracotta/40 shadow-2xl p-3 animate-slide-up z-50">
                <div className="px-3 py-2 border-b border-ayurveda-border/60 mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-ayurveda-muted">Clinic Navigation</span>
                  <span className="text-[11px] font-bold text-ayurveda-terracotta bg-ayurveda-terracotta/10 px-2 py-0.5 rounded-full">7 Sections</span>
                </div>

                <div className="space-y-1 max-h-[70vh] overflow-y-auto pr-1">
                  {navItems.map((item) => {
                    const IconComp = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full p-3 rounded-2xl text-left transition-all flex items-start gap-3 group ${
                          isActive
                            ? 'bg-gradient-to-r from-ayurveda-terracotta to-[#A8551E] text-white shadow-md font-bold'
                            : item.isSpecial
                              ? 'bg-ayurveda-saffron/20 hover:bg-ayurveda-saffron/30 text-ayurveda-brown border border-ayurveda-saffron/40 font-semibold'
                              : 'hover:bg-[#FAF3E7] text-ayurveda-brown'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isActive 
                            ? 'bg-white/20 text-white' 
                            : item.isSpecial 
                              ? 'bg-ayurveda-saffron text-ayurveda-brown' 
                              : 'bg-ayurveda-cream group-hover:bg-ayurveda-terracotta group-hover:text-white text-ayurveda-brown'
                        }`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-serif truncate">{item.label}</span>
                            {isActive && <Check className="w-4 h-4 shrink-0 text-ayurveda-saffron" />}
                          </div>
                          <p className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-white/80' : 'text-ayurveda-muted'}`}>
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Call Assistant Footer in Dropdown */}
                <div className="mt-2 pt-2 border-t border-ayurveda-border/60 px-2 flex items-center justify-between text-xs">
                  <span className="text-ayurveda-muted font-medium">Need immediate assistance?</span>
                  <a
                    href={`tel:${doctorProfile.clinic.phone}`}
                    className="font-bold text-ayurveda-green hover:underline flex items-center gap-1"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>{doctorProfile.clinic.phone}</span>
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>
      </nav>
    </header>
  );
}
