import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, Sparkles } from 'lucide-react';

const BUSINESS_NAME = "Emerald Premises";
const TAGLINE = "We deliver good houses";
const CONTACT_EMAIL = "contact@nexusdynamics.io";
const CONTACT_PHONE = "+14155552671";
const ACCENT_HEX = "#14b8a6";
const SERVICES = ["Villas","Appartments","Studios"];

export default function App() {
  const [inquired, setInquired] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Navigation */}
      <nav className="border-b border-slate-800/80 px-8 py-5 flex justify-between items-center backdrop-blur-xl sticky top-0 z-50 bg-slate-950/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white shadow-lg" style={{ background: ACCENT_HEX }}>
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">{BUSINESS_NAME}</span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hidden sm:inline-flex text-sm text-slate-400 hover:text-white transition">
            {CONTACT_EMAIL}
          </a>
          <button
            onClick={() => setInquired(true)}
            className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition shadow-lg hover:brightness-110 active:scale-95"
            style={{ background: ACCENT_HEX, color: "#ffffff" }}
          >
            {inquired ? "Request Sent" : "Get in Touch"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-24 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-slate-800 bg-slate-900/60" style={{ color: ACCENT_HEX }}>
            <span className="w-2 h-2 rounded-full animate-ping" style={{ background: ACCENT_HEX }} />
            <span>Autonomous Web Synthesis Deployment</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.08] text-white">
            {TAGLINE}
          </h1>
          <p className="text-lg text-slate-400 font-light max-w-xl leading-relaxed">
            Synthesized and deployed live via our autonomous multi-agent cloud engine. Powered by Google Gemini, GitHub Git Data API, and Vercel Edge.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition shadow-xl hover:translate-y-[-2px]"
              style={{ background: ACCENT_HEX, color: "#ffffff" }}
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 border border-slate-800 bg-slate-900/60 hover:bg-slate-800 transition"
            >
              <Phone className="w-4 h-4 text-slate-400" /> {CONTACT_PHONE}
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {SERVICES.map((service, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/70 transition-all duration-300 hover:border-slate-700 group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-6 text-sm" style={{ background: `${ACCENT_HEX}20`, color: ACCENT_HEX }}>
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{service}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Precision execution delivered with automated continuous integration and global CDN performance.
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 px-8 py-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
        <div>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. Autonomous Production Scaffolding.</div>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {CONTACT_EMAIL}</span>
          <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {CONTACT_PHONE}</span>
        </div>
      </footer>
    </div>
  );
}
