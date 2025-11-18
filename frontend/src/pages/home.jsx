import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Activity, Users, Calendar, Shield, Clock, Heart } from "lucide-react";

const Home = () => {
  return (
    <div className="bg-white text-gray-900 overflow-hidden">
      {/* Hero Section */}
      <section id="home" className="h-screen relative bg-gradient-to-br from-white via-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-6">
              <Activity className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="block">Caring Today,</span>
              <span className="block text-green-600">Healing Tomorrow</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Welcome to the Mindoro State University Clinic System — providing
              fast, organized, and digital access to medical consultations,
              health records, and certifications.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* FIXED: Changed /register to /auth/signup */}
              <Link to="/auth/signup">
                <Button size="lg" className="bg-green-500 hover:bg-green-700 text-white">
                  Register
                </Button>
              </Link>
              {/* FIXED: Changed /login to /auth/login */}
              <Link to="/auth/login">
                <Button variant="outline" size="lg" className="border-3 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white">
                  Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-500">
              <img
                src="/images/clinic.jpg"
                alt="MSU Clinic System"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-amber-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-green-600">Clinic</span>{" "}
              <span className="text-amber-900">Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Access a modern and efficient university clinic system — all your
              medical needs in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Calendar,
                title: "Appointments",
                desc: "Book consultations and check-ups with available clinicians online.",
              },
              {
                icon: Heart,
                title: "Health Records",
                desc: "View your medical history, prescriptions, and diagnosis securely.",
              },
              {
                icon: Shield,
                title: "Medical Certificates",
                desc: "Request digital medical and dental certificates easily.",
              },
              {
                icon: Users,
                title: "Clinician Portal",
                desc: "Clinicians manage patient queues, update records, and issue reports.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i} className="hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-10 h-10 text-green-600" />
                    </div>
                    <CardTitle className="text-xl text-center">{item.title}</CardTitle>
                    <CardDescription className="text-center">{item.desc}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-16 bg-gradient-to-r from-green-400 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["2,500+", "Registered Patients"],
            ["1,200+", "Completed Consultations"],
            ["30+", "Active Clinicians"],
            ["98%", "Patient Satisfaction"],
          ].map(([num, label], i) => (
            <div key={i}>
              <div className="text-4xl font-bold mb-2">{num}</div>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Access Section */}
      <section id="quick-access" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-green-600">Quick</span>{" "}
              <span className="text-amber-900">Access</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Access important services in just a click.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Calendar,
                title: "Set Appointment",
                desc: "Book your clinic visit online.",
              },
              {
                icon: Users,
                title: "View Clinicians",
                desc: "See available doctors and nurses.",
              },
              {
                icon: Heart,
                title: "Health Tips",
                desc: "Read about wellness and prevention.",
              },
              {
                icon: Clock,
                title: "Contact Clinic",
                desc: "Get in touch with our staff.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i} className="hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-green-600" />
                    </div>
                    <CardTitle className="text-xl text-center">{item.title}</CardTitle>
                    <CardDescription className="text-center">{item.desc}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl text-gray-900">Who We Serve</h2>
            <p className="text-gray-600 mt-2">Tailored experiences for every user</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-green-600 transition-colors">
              <CardHeader>
                <Heart className="w-10 h-10 text-green-600 mb-2 mx-auto" />
                <CardTitle className="text-center">Patients</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600 text-center">
                  Book appointments, access medical records, upload documents, and request certificates.
                </p>
                {/* FIXED: Changed /register to /auth/signup */}
                <Link to="/auth/signup">
                  <Button variant="outline" className="w-full">Patient Portal</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-600 transition-colors">
              <CardHeader>
                <Users className="w-10 h-10 text-green-600 mb-2 mx-auto" />
                <CardTitle className="text-center">Clinicians</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600 text-center">
                  Manage patient lists, view schedules, handle requests, and maintain clinical workflows.
                </p>
                {/* FIXED: Changed /login to /auth/login */}
                <Link to="/auth/login">
                  <Button variant="outline" className="w-full">Clinician Login</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-600 transition-colors">
              <CardHeader>
                <Shield className="w-10 h-10 text-green-600 mb-2 mx-auto" />
                <CardTitle className="text-center">Administrators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600 text-center">
                  Manage users, view reports, configure settings, and oversee system operations.
                </p>
                {/* FIXED: Changed /login to /auth/login */}
                <Link to="/auth/login">
                  <Button variant="outline" className="w-full">Admin Login</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gradient-to-r from-green-700 to-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xl font-semibold mb-3">Mindoro State University - Bongabong Campus Clinic</h4>
            <p className="text-sm text-green-100/90">
              Fast, organized, and digital access to medical consultations, health records, and certifications.
            </p>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Quick links</h5>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {/* FIXED: Changed /register to /auth/signup */}
              <li>
                <Link to="/auth/signup" className="hover:underline">
                  Register
                </Link>
              </li>
              {/* FIXED: Changed /login to /auth/login */}
              <li>
                <Link to="/auth/login" className="hover:underline">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Contact</h5>
            <p className="text-sm">clinic@msu.edu.ph</p>
            <p className="text-sm">+63 912 345 6789</p>
          </div>
        </div>

        <div className="mt-8 border-t border-green-600/40 pt-6 text-center text-sm text-green-100/80">
          © {new Date().getFullYear()} Mindoro State University. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;