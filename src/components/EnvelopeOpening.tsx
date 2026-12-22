import React, { useState } from "react";
import { motion, AnimatePresence } from 'motion/react';
import { FloatingPetals } from './FloatingPetals';
import { WEDDING } from '../config';

export function EnvelopeOpening({ onComplete, onMusicStart, guestName = '' }: { onComplete: () => void, onMusicStart?: () => void, guestName?: string }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showPetals, setShowPetals] = useState(false);

  const handleStart = () => {
    setIsOpening(true);
    if (onMusicStart) onMusicStart();
    
    setTimeout(() => setShowPetals(true), 600);

    setTimeout(() => {
      onComplete();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {!isOpening ? (
        <motion.div 
          exit={{ opacity: 0, scale: 1.05 }} 
          transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }}
          className="fixed inset-0 bg-texture-paper flex items-center justify-center overflow-hidden z-[100]"
        >
          {showPetals && <FloatingPetals count={8} maxDelay={0} />}
          
          <div className="relative w-[90%] max-w-md aspect-[4/3] flex items-center justify-center">
            {/* Envelope Back (behind card) */}
            <motion.div 
              className="absolute inset-0 bg-[#1C1C1C] shadow-xl border border-[#2E2E2E]"
            />
            
            {/* The Card Sliding Up */}
            <motion.div 
              animate={isOpening ? { y: -150, opacity: 0 } : { y: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
              className="absolute inset-2 bg-texture-paper vintage-border flex flex-col items-center justify-center"
            >
              <div className="vintage-corners-inner absolute inset-2" />
              <div className="text-center">
                <h2 className="font-serif text-[#F3ECEC] text-xl sm:text-2xl italic tracking-wider mb-2">{WEDDING.groom.firstName} & {WEDDING.bride.firstName}</h2>
                {guestName && (
                  <p className="font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#E63946] px-6">For {guestName}</p>
                )}
              </div>
            </motion.div>

            {/* Envelope Front Flaps (bottom, left, right) */}
            <div className="absolute inset-0 pointer-events-none">
               <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="w-full h-full drop-shadow-md">
                 <path d="M0,0 L200,150 L400,0 L400,300 L0,300 Z" fill="#1C1C1C" stroke="#2E2E2E" strokeWidth="1" />
                 <path d="M0,0 L200,150 L400,0" fill="none" stroke="#A4161A" strokeWidth="2" strokeDasharray="4 2" />
               </svg>
            </div>

            {/* Envelope Top Flap */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-[60%] origin-top z-20 flex justify-center"
              animate={isOpening ? { rotateX: -180 } : { rotateX: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 backface-hidden">
                <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="w-full h-full drop-shadow-lg">
                  <path d="M0,0 L400,0 L200,180 Z" fill="#1C1C1C" stroke="#2E2E2E" strokeWidth="1" />
                  <path d="M0,0 L200,180 L400,0" fill="none" stroke="#A4161A" strokeWidth="1" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-[#D0182B] rotate-180" style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}>
                <svg viewBox="0 0 400 180" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M0,180 L400,180 L200,0 Z" fill="#D0182B" />
                </svg>
              </div>
              
              {/* Wax Seal */}
              <motion.button
                onClick={handleStart}
                animate={isOpening ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#D0182B] shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform border border-[#E63946]"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                  <span className="font-serif text-[#FFFFFF] text-lg">{WEDDING.monogram}</span>
                </div>
              </motion.button>
            </motion.div>
          </div>

          {!isOpening && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
              <p className="font-sans text-xs tracking-[0.3em] text-[#F3ECEC] uppercase mb-2">Open the invitation</p>
              <motion.div 
                animate={{ y: [0, 5, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-[1px] h-12 bg-gradient-to-b from-[#A4161A] to-transparent"
              />
            </motion.div>
          )}

        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
