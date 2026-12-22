import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RSVPForm } from './RSVPForm';

export function RSVPSection({ guestName = '' }: { guestName?: string }) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <section className="min-h-screen bg-[#0B0B0B] relative flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 overflow-hidden border-t border-[#A4161A]/30">
      <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none"></div>
      
      {/* Decorative Burgundy Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="w-full max-w-3xl border-2 border-[#D0182B] p-8 md:p-16 relative flex flex-col items-center text-center bg-[#1C1C1C] shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
      >
        {/* Inner thin border */}
        <div className="absolute inset-2 border border-[#D0182B]/40 pointer-events-none"></div>

        {/* Vintage botanical top */}
        <div className="w-12 h-12 mb-8 opacity-80">
          <svg viewBox="0 0 100 100" className="w-8 h-8 fill-none stroke-[#D0182B]" strokeWidth="2">
             <path d="M50 100 Q 50 60 20 50 Q 50 40 50 0 Q 50 40 80 50 Q 50 60 50 100" />
          </svg>
        </div>

        <h2 className="font-serif text-3xl md:text-5xl text-[#D0182B] uppercase tracking-[0.2em] mb-8">
          Kindly Join Us
        </h2>

        <p className="font-serif italic text-xl md:text-3xl text-[#F3ECEC] mb-8 max-w-md">
          Your presence would make our celebration complete.
        </p>

        <p className="font-sans text-xs md:text-sm tracking-[0.2em] text-[#F3ECEC] uppercase mb-12 font-medium">
          Kindly let us know if you can join us
        </p>

        {/* Vintage Seal/Label Button */}
        <button 
          onClick={() => setIsFormOpen(true)}
          className="relative group bg-[#D0182B] text-[#FFFFFF] px-12 py-4 shadow-xl border border-[#E63946] hover:-translate-y-1 transition-transform"
        >
          {/* Inner dash border for printed label effect */}
          <div className="absolute inset-1 border border-[#FFFFFF]/30 border-dashed pointer-events-none"></div>
          <span className="font-sans text-sm tracking-[0.3em] uppercase relative z-10">RSVP</span>
        </button>

      </motion.div>

      <AnimatePresence>
        {isFormOpen && (
          <RSVPForm guestName={guestName} onClose={() => setIsFormOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}
