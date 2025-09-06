'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Leadership from '@/components/Leadership';
import JoinSection from '@/components/JoinSection';
import Footer from '@/components/Footer';
import { FaDiscord, FaShieldAlt, FaUsers, FaClipboardCheck } from 'react-icons/fa';

export default function Home() {
  // Smooth scrolling for anchor links
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80, // Offset for fixed header
              behavior: 'smooth'
            });
            
            // Update URL without adding to history
            if (history.pushState) {
              history.pushState(null, '', targetId);
            } else {
              location.hash = targetId;
            }
          }
        });
      });
    }
  }, []);

  return (
    <div id="home">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center text-center px-4 bg-[url('/hero-bg.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/60 z-0" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              California Police Department
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-300">
              Serving and protecting the Roblox community with honor and integrity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://discord.gg/HMtrfeacQR"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-primary-dark px-8 py-4 rounded-md font-semibold hover:bg-accent-dark transition-colors flex items-center justify-center gap-2"
              >
                <FaDiscord className="text-xl" /> Join Our Discord
              </a>
              <a
                href="#about"
                className="border-2 border-accent text-accent px-8 py-4 rounded-md font-semibold hover:bg-accent/10 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 text-white">
              Why Join CPD?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <FaShieldAlt className="text-4xl mb-4 text-accent" />,
                  title: "Professional Training",
                  description: "Receive top-notch training from experienced officers to excel in your role."
                },
                {
                  icon: <FaUsers className="text-4xl mb-4 text-accent" />,
                  title: "Active Community",
                  description: "Join a vibrant community of players dedicated to roleplay and teamwork."
                },
                {
                  icon: <FaClipboardCheck className="text-4xl mb-4 text-accent" />,
                  title: "Structured Ranks",
                  description: "Progress through our ranking system with clear goals and achievements."
                }
              ].map((feature, index) => (
                <div key={index} className="bg-primary-light p-8 rounded-lg hover:shadow-lg hover:shadow-accent/10 transition-all">
                  <div className="flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-slate-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">About Us</h2>
            <div className="space-y-6 text-lg text-slate-300">
              <p>
                The California Police Department is a premier law enforcement group in the Roblox Tower Defense Pr0s community. 
                We are committed to maintaining peace, order, and justice through professional roleplay and community engagement.
              </p>
              <p>
                Our mission is to provide an immersive and enjoyable experience for all members while upholding the highest 
                standards of conduct and professionalism. We strive to create a welcoming environment where players can develop 
                their skills and make lasting friendships.
              </p>
              <p>
                Join us today and become part of a dedicated team that values integrity, teamwork, and excellence in all aspects 
                of law enforcement roleplay.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <Leadership />

        {/* Join Section */}
        <JoinSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
