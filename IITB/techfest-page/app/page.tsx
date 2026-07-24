"use client";

import React, { useState } from 'react';

export default function TechfestLandingPage() {
  const [activeDay, setActiveDay] = useState(1);

  const scheduleDay1 = [
    { time: '09:00 AM', title: 'Inauguration & System Boot', location: 'Convocation Hall' },
    { time: '11:30 AM', title: 'Neural Interface Workshop', location: 'Tech Lab Alpha' },
    { time: '02:00 PM', title: 'Robowars: The Metal Coliseum', location: 'Main Arena' },
  ];

  const scheduleDay2 = [
    { time: '10:00 AM', title: 'AI Ethics & Human Integration', location: 'Seminar Hall' },
    { time: '01:00 PM', title: 'Drone Racing: Skynet Circuit', location: 'Gymkhana Grounds' },
    { time: '04:30 PM', title: 'Closing Ceremony & Awards', location: 'Convocation Hall' },
  ];

  const activeSchedule = activeDay === 1 ? scheduleDay1 : scheduleDay2;

  return (
    <div className="relative min-h-screen bg-slate-50 font-sans selection:bg-cyan-200 text-slate-800">
      
      {/* Global Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-300/20 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-300/15 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-blue-300/15 blur-[120px]" />
        {/* Subtle high-tech grid */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      </div>

      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 p-4">
        <div className="max-w-6xl mx-auto bg-white/70 backdrop-blur-md border border-white/50 rounded-2xl px-6 py-4 flex justify-between items-center shadow-sm">
          <div className="text-xl font-extrabold tracking-tighter flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
            TECHFEST<span className="text-cyan-600 font-light">IITB</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
            <a href="#about" className="hover:text-cyan-600 transition-colors">About</a>
            <a href="#features" className="hover:text-cyan-600 transition-colors">Modules</a>
            <a href="#schedule" className="hover:text-cyan-600 transition-colors">Schedule</a>
          </div>
          <button className="px-5 py-2 bg-slate-800 text-white rounded-xl text-sm font-bold hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/20">
            Access Portal
          </button>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center pt-32 px-4 max-w-6xl mx-auto space-y-32 pb-32">
        
        {/* 1. HERO SECTION */}
        <section className="flex flex-col items-center text-center w-full mt-10 md:mt-20">
          <div className="flex items-center gap-3 mb-6 px-4 py-1.5 rounded-full bg-white/80 border border-slate-200 text-cyan-700 text-xs font-bold tracking-[0.2em] uppercase shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            System Online // V 24.0
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold text-slate-800 tracking-tight mb-6 leading-[1.1]">
            The Dawn of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-500">
              Pristine Cybernetics
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl font-medium leading-relaxed">
            Experience the pinnacle of technological evolution. Join us at IIT Bombay for Asia's largest showcase of robotics, advanced intelligence, and human-machine integration.
          </p>

          <button className="group relative px-10 py-4 bg-slate-800 text-white rounded-2xl font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25">
            <span className="relative z-10 flex items-center gap-3">
              Initialize Registration
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </section>

        {/* 2. FEATURES / MODULES SECTION */}
        <section id="features" className="w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Core Processing Modules</h2>
            <p className="text-slate-500">Discover the advanced domains of this year's festival.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[
              { title: 'Neural Networks', desc: 'Dive into the latest architectures powering modern AI and machine learning.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
              { title: 'Bionic Robotics', desc: 'Witness machinery mimicking biological perfection in our competitive arenas.', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
              { title: 'Augmented Reality', desc: 'Step beyond the physical realm into hyper-realistic virtual environments.', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' }
            ].map((feature, idx) => (
              <div key={idx} className="group p-8 bg-white/60 backdrop-blur-xl border border-white/60 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(6,182,212,0.12)] transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-100 to-emerald-50 flex items-center justify-center mb-6 border border-cyan-100 text-cyan-600 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. INTERACTIVE SCHEDULE SECTION */}
        <section id="schedule" className="w-full max-w-4xl mx-auto">
          <div className="bg-white/60 backdrop-blur-xl border border-white/60 rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
              <div>
                <h2 className="text-3xl font-extrabold mb-2">Event Synchronization</h2>
                <p className="text-slate-500">Live operational timeline for Techfest.</p>
              </div>
              
              {/* Day Toggle */}
              <div className="flex bg-slate-200/50 p-1.5 rounded-2xl">
                {[1, 2].map((day) => (
                  <button 
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-6 py-2 rounded-xl font-bold text-sm transition-all duration-300 ${activeDay === day ? 'bg-white text-cyan-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Day 0{day}
                  </button>
                ))}
              </div>
            </div>

            {/* Schedule List */}
            <div className="space-y-4">
              {activeSchedule.map((event, idx) => (
                <div key={idx} className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-white/50 border border-white rounded-2xl hover:bg-cyan-50/50 hover:border-cyan-100 transition-all duration-300">
                  <div className="flex items-center gap-6 mb-4 md:mb-0">
                    <div className="text-cyan-600 font-bold font-mono tracking-tight bg-cyan-50 px-3 py-1 rounded-lg">
                      {event.time}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 group-hover:text-cyan-700 transition-colors">{event.title}</h4>
                      <div className="flex items-center text-sm text-slate-500 mt-1 gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {event.location}
                      </div>
                    </div>
                  </div>
                  <button className="text-sm font-bold text-slate-400 group-hover:text-cyan-600 transition-colors flex items-center gap-1">
                    Details
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/50 bg-white/30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-extrabold tracking-tighter flex items-center gap-2 grayscale opacity-70">
            TECHFEST<span className="font-light">IITB</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} IIT Bombay. Designed for the Future.
          </p>
        </div>
      </footer>
    </div>
  );
}