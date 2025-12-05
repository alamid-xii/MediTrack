import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, BookOpen, Users, Shield, Settings, PenTool, Search, Clock, CheckCircle, Calendar, ArrowRight, Heart } from 'lucide-react';

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'resources', 'libraries', 'stats', 'access'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#01377D] shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
              <Activity className="w-8 h-8 text-[#d2ffb6]" />
              <span className="text-xl font-bold text-white">MediTrack</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'resources', label: 'Resources' },
                { id: 'libraries', label: 'Features' },
                { id: 'stats', label: 'Stats' },
                { id: 'access', label: 'Quick Access' }
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`font-medium transition-colors duration-300 pb-1 ${
                    activeSection === id
                      ? 'text-[#d2ffb6] border-b-2 border-[#d2ffb6]'
                      : 'text-[#97E7F5] hover:text-[#d2ffb6]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <Link
                to="/auth/login"
                className="px-4 py-2 text-[#97E7F5] hover:text-[#d2ffb6] font-medium transition-all duration-300 hover:scale-105"
              >
                Login
              </Link>
              <Link
                to="/auth/signup"
                className="px-6 py-2 bg-[#26B170] text-white rounded-lg font-semibold hover:bg-[#d2ffb6] hover:text-[#26B170] transition-all duration-300 hover:scale-105"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-white relative overflow-hidden">
        
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-[#009DD1] mb-6 leading-tight">
                <span className="block">Modern Healthcare,</span>
                <span className="block text-[#01377D]">Better Tomorrow</span>
              </h1>
              <p className="text-xl text-[#01377D] mb-8 max-w-2xl">
                Simplifying healthcare management for better patient care. Access medical records, book appointments, and manage health documents seamlessly.
              </p>
              
              {/* Search Bar */}
              <div className="mb-8 max-w-xl mx-auto lg:mx-0">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Search medical services, doctors, departments..."
                    className="w-full px-6 py-4 pl-12 rounded-lg border-2 border-[#009DD1]/30 focus:border-[#26B170] focus:ring-4 focus:ring-[#97E7F5]/50 transition-all duration-300 text-lg shadow-lg group-hover:shadow-xl bg-white"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#009DD1] w-5 h-5" />
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/auth/signup"
                  className="bg-[#26B170] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#7ED348] hover:scale-105 active:scale-95 shadow-lg transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <Users className="w-5 h-5" />
                  Get Started
                </Link>
                <Link
                  to="/auth/login"
                  className="border-2 border-[#009DD1] text-[#009DD1] px-8 py-4 rounded-lg font-semibold hover:bg-[#009DD1] hover:text-white hover:scale-105 active:scale-95 shadow-lg transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <Search className="w-5 h-5" />
                  Browse Services
                </Link>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative">
              <div className="relative z-0 transform hover:scale-105 transition-transform duration-500">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://i.pinimg.com/1200x/55/81/80/558180f961f4da7db384c55903ae464c.jpg"
                    alt="Healthcare Management"
                    className="w-full h-[600px] object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 flex items-end z-10">
                    <div className="p-4 text-[#009DD1] bg-white/90 w-full">
                      <h3 className="text-lg font-bold">MediTrack Clinic System</h3>
                      <p className="text-sm opacity-90">University Health Services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-[#97E7F5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#01377D] mb-4">
              <span className="text-[#009DD1]">Our</span>{' '}
              <span className="text-[#01377D]">Services</span>
            </h2>
            <p className="text-xl text-[#01377D] max-w-3xl mx-auto">
              Comprehensive healthcare services tailored for every member of our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Patient Card */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:border-2 hover:border-[#26B170] transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
              <div className="w-20 h-20 bg-[#009DD1]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#009DD1]/20 transition-colors duration-300">
                <Users className="w-8 h-8 text-[#009DD1]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-4">Patients</h3>
              <p className="text-[#01377D] leading-relaxed">
                Book appointments, access medical records, request certificates, and manage your health documents online
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#26B170] text-sm font-semibold">Learn more →</span>
              </div>
            </div>

            {/* Clinician Card */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:border-2 hover:border-[#26B170] transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
              <div className="w-20 h-20 bg-[#26B170]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#26B170]/20 transition-colors duration-300">
                <Shield className="w-8 h-8 text-[#26B170]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-4">Clinicians</h3>
              <p className="text-[#01377D] leading-relaxed">
                Manage patient schedules, review requests, approve certificates, and access patient information securely
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#26B170] text-sm font-semibold">Learn more →</span>
              </div>
            </div>

            {/* Admin Card */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:border-2 hover:border-[#7ED348] transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
              <div className="w-20 h-20 bg-[#7ED348]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#7ED348]/30 transition-colors duration-300">
                <Settings className="w-8 h-8 text-[#7ED348]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-4">Administrators</h3>
              <p className="text-[#01377D] leading-relaxed">
                Manage users, generate reports, monitor system health, and oversee all clinic operations efficiently
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#7ED348] text-sm font-semibold">Learn more →</span>
              </div>
            </div>

            {/* Staff Card */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:border-2 hover:border-[#009DD1] transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
              <div className="w-20 h-20 bg-[#009DD1]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#009DD1]/20 transition-colors duration-300">
                <PenTool className="w-8 h-8 text-[#009DD1]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-4">Medical Staff</h3>
              <p className="text-[#01377D] leading-relaxed">
                Document patient visits, update medical records, coordinate care, and support healthcare delivery
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[#009DD1] text-sm font-semibold">Learn more →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="libraries" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Feature Grid */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#97E7F5]/30 via-[#009DD1]/10 to-[#26B170]/10 rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <BookOpen className="w-10 h-10 text-[#009DD1] mb-4" />
                    <h4 className="font-semibold text-[#01377D]">Digital Records</h4>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                    <Calendar className="w-10 h-10 text-[#26B170] mb-4" />
                    <h4 className="font-semibold text-[#01377D]">Easy Booking</h4>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <Search className="w-10 h-10 text-[#7ED348] mb-4" />
                    <h4 className="font-semibold text-[#01377D]">Quick Access</h4>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300">
                    <Clock className="w-10 h-10 text-[#009DD1] mb-4" />
                    <h4 className="font-semibold text-[#01377D]">24/7 Available</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold text-[#01377D] mb-6">
                <span className="text-[#009DD1]">Our</span>{' '}
                <span className="text-[#01377D]">Features</span>
              </h2>
              <p className="text-lg text-[#01377D] mb-8 leading-relaxed">
                Access your complete medical history, book appointments with healthcare providers, and manage all your health documents in one secure platform. Our system ensures your data is protected while being accessible whenever you need it.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#26B170]">
                  <CheckCircle className="w-5 h-5" />
                  <span>Secure electronic health records</span>
                </div>
                <div className="flex items-center gap-3 text-[#26B170]">
                  <CheckCircle className="w-5 h-5" />
                  <span>Online appointment scheduling</span>
                </div>
                <div className="flex items-center gap-3 text-[#26B170]">
                  <CheckCircle className="w-5 h-5" />
                  <span>Instant medical certificate requests</span>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  to="/auth/signup"
                  className="inline-flex bg-[#26B170] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#7ED348] hover:scale-105 active:scale-95 shadow-lg transition-all duration-300 items-center gap-3 group"
                >
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section id="stats" className="py-16 bg-[#009DD1] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-110 transition-transform duration-300 cursor-pointer">
              <div className="text-4xl font-bold mb-2 text-[#aaff75]">2,845</div>
              <p className="text-white">Total Patients</p>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300 cursor-pointer">
              <div className="text-4xl font-bold mb-2 text-[#aaff75]">1,234</div>
              <p className="text-white">Active Sessions</p>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300 cursor-pointer">
              <div className="text-4xl font-bold mb-2 text-[#aaff75]">456</div>
              <p className="text-white">Appointments Today</p>
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300 cursor-pointer">
              <div className="text-4xl font-bold mb-2 text-[#aaff75]">99.8%</div>
              <p className="text-white">System Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section id="access" className="py-20 bg-[#97E7F5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#01377D] mb-4">
              <span className="text-[#009DD1]">Quick</span>{' '}
              <span className="text-[#01377D]">Access</span>
            </h2>
            <p className="text-xl text-[#01377D] max-w-3xl mx-auto">
              Get instant access to essential healthcare services and resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/auth/login"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-left group  border-2 border-transparent hover:border-[#26B170]"
            >
              <div className="w-16 h-16 bg-[#009DD1]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#009DD1]/20 transition-colors duration-300">
                <Search className="w-6 h-6 text-[#009DD1]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-3">Book Appointment</h3>
              <p className="text-[#01377D] text-sm leading-relaxed">Schedule your visit with our healthcare professionals quickly and easily</p>
              <div className="mt-4 text-[#26B170] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Click to book →
              </div>
            </Link>

            <Link
              to="/auth/login"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-left group border-2 border-transparent hover:border-[#7ED348]"
            >
              <div className="w-16 h-16 bg-[#7ED348]/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#7ED348]/30 transition-colors duration-300">
                <Clock className="w-6 h-6 text-[#7ED348]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-3">Clinic Hours</h3>
              <p className="text-[#01377D] text-sm leading-relaxed">Mon-Fri: 8AM-5PM | Sat: 9AM-12PM | Emergency: 24/7</p>
              <div className="mt-4 text-[#7ED348] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View details →
              </div>
            </Link>

            <Link
              to="/auth/signup"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-left group border-2 border-transparent hover:border-[#26B170]"
            >
              <div className="w-16 h-16 bg-[#26B170]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#26B170]/20 transition-colors duration-300">
                <Users className="w-6 h-6 text-[#26B170]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-3">Get Started</h3>
              <p className="text-[#01377D] text-sm leading-relaxed">Register for an account and access all healthcare services</p>
              <div className="mt-4 text-[#26B170] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Register now →
              </div>
            </Link>

            <Link
              to="/auth/login"
              className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-left group border-2 border-transparent hover:border-[#009DD1]"
            >
              <div className="w-16 h-16 bg-[#009DD1]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#009DD1]/20 transition-colors duration-300">
                <Calendar className="w-6 h-6 text-[#009DD1]" />
              </div>
              <h3 className="text-xl font-semibold text-[#01377D] mb-3">My Records</h3>
              <p className="text-[#01377D] text-sm leading-relaxed">Access your medical history, prescriptions and health documents</p>
              <div className="mt-4 text-[#009DD1] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View records →
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#01377D] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-8 h-8 text-[#7ED348]" />
                <span className="text-xl font-bold">MediTrack</span>
              </div>
              <p className="text-[#97E7F5]">
                Modern healthcare management system for better patient care and clinic operations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-[#97E7F5]">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-[#7ED348]">Home</button></li>
                <li><button onClick={() => scrollToSection('resources')} className="hover:text-[#7ED348]">Services</button></li>
                <li><button onClick={() => scrollToSection('libraries')} className="hover:text-[#7ED348]">Features</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-[#97E7F5]">
                <li>University Health Center</li>
                <li>clinic@university.edu</li>
                <li>(123) 456-7890</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#009DD1] mt-8 pt-8 text-center text-[#97E7F5]">
            <p>© 2025 MediTrack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;