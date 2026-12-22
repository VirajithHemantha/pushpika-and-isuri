import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { submitToSheet } from '../config';

// Wishes are saved to the Google Sheet only; they are intentionally NOT displayed on the invitation.
export function WishesSection({ guestName = '' }: { guestName?: string }) {
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setIsSubmitting(true);
    try {
      await submitToSheet('WISHES', { name: name.trim(), message: message.trim(), invitedAs: guestName });
      setMessage('');
      setSent(true);
      toast.success('Thank you for your lovely wishes!');
    } catch (error) {
      console.error('Wish submit failed:', error);
      toast.error('Sorry, something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldCls =
    'w-full bg-transparent border-b border-[#B79A63]/50 pb-2 text-[#3C2B25] font-serif text-xl text-center focus:outline-none focus:border-[#681F2B] transition-colors placeholder:text-[#3C2B25]/30';

  return (
    <section className="bg-[#E8D8BC] relative flex flex-col items-center justify-center px-6 py-28 overflow-hidden border-t border-[#B79A63]/30">
      <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="w-full max-w-2xl bg-[#FAF4E7] border border-[#B79A63] p-8 md:p-14 relative shadow-[0_10px_30px_rgba(60,43,37,0.1)] flex flex-col items-center text-center"
      >
        <div className="vintage-corners-inner absolute inset-2 pointer-events-none"></div>

        <h2 className="font-serif text-3xl md:text-5xl text-[#3C2B25] uppercase tracking-[0.2em] mb-6">
          Blessings & Wishes
        </h2>
        <p className="font-serif italic text-lg md:text-xl text-[#3C2B25]/80 mb-10 max-w-md">
          Leave a little note or a blessing for our journey ahead.
        </p>

        {sent ? (
          <div className="flex flex-col items-center gap-6">
            <p className="font-serif italic text-2xl text-[#681F2B]">Your wishes have been sent with love.</p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="font-sans text-xs tracking-[0.2em] uppercase text-[#681F2B] border-b border-[#681F2B]/50 pb-1"
            >
              Send another wish
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8 relative z-10">
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs tracking-[0.2em] text-[#3C2B25] uppercase">Your Name</label>
              <input required type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Your name" className={fieldCls} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-sans text-xs tracking-[0.2em] text-[#3C2B25] uppercase">Your Message</label>
              <textarea required value={message} onChange={(e) => setMessage(e.target.value)}
                placeholder="Wishing you a lifetime of happiness..." rows={4}
                className={`${fieldCls} resize-none`} />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full bg-[#681F2B] text-[#FAF4E7] py-4 font-sans text-xs tracking-[0.2em] uppercase hover:bg-[#7D3942] transition-colors disabled:opacity-60 flex items-center justify-center gap-3 border border-[#681F2B]"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Send Wishes</>}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
