import React, { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Link2, Copy, MessageSquareText } from 'lucide-react';
import { WEDDING } from '../config';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/** Combine prefix + name. "Dear" is a greeting style, so it adds nothing to the display name. */
export function buildDisplayName(prefix: Prefix, name: string): string {
  const clean = name.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  switch (prefix) {
    case 'Family':
      return `${clean} and Family`;
    case 'Dear':
      return clean;
    default:
      return `${prefix} ${clean}`;
  }
}

/** The message already starts with "Dear", so the greeting never duplicates it. */
export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

export function buildLink(displayName: string): string {
  // Encode dots too ("Mr.") so servers never treat the path as a file extension.
  return `${window.location.origin}/${encodeURIComponent(displayName).replace(/\./g, '%2E')}`;
}

export function buildMessage(displayName: string, link: string): string {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our engagement invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groom.name} & ${WEDDING.bride.name}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

export function AdminPage() {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ displayName: string; link: string; message: string } | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = buildDisplayName(prefix, guestName);
    if (!displayName) {
      toast.error('Please enter a guest name');
      return;
    }
    const link = buildLink(displayName);
    setGenerated({ displayName, link, message: buildMessage(displayName, link) });
  };

  const copyLink = async () => {
    if (!generated) return;
    await copyText(generated.link);
    toast.success('Link copied!');
  };

  const copyMessage = async () => {
    if (!generated) return;
    await copyText(generated.message);
    toast.success('Message copied!');
  };

  const inputCls =
    'w-full bg-[#1C1C1C] border border-[#A4161A]/60 px-4 py-3 text-[#F3ECEC] font-sans text-base focus:outline-none focus:border-[#D0182B] transition-colors';
  const btnBase =
    'flex items-center justify-center gap-2 px-5 py-3 font-sans text-xs tracking-[0.2em] uppercase transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F3ECEC] py-12 px-4">
      <Toaster position="top-center" theme="dark" toastOptions={{
        style: { background: '#1C1C1C', color: '#F3ECEC', border: '1px solid #A4161A' },
      }} />

      <div className="max-w-2xl mx-auto bg-[#1C1C1C] border border-[#A4161A]/50 shadow-xl p-6 md:p-10">
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#E63946] text-center mb-2">Admin</p>
        <h1 className="font-serif text-3xl md:text-4xl text-[#D0182B] text-center mb-1">Invitation Link Generator</h1>
        <p className="font-serif italic text-center text-[#F3ECEC]/70 mb-8">
          {WEDDING.groom.name} &amp; {WEDDING.bride.name}
        </p>

        <form onSubmit={handleGenerate} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="prefix" className="font-sans text-xs tracking-[0.2em] uppercase">Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value as Prefix)}
              className={inputCls}
            >
              {PREFIXES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="guestName" className="font-sans text-xs tracking-[0.2em] uppercase">Guest Name</label>
            <input
              id="guestName"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Sanjaya"
              className={inputCls}
              autoComplete="off"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button type="submit" className={`${btnBase} flex-1 bg-[#D0182B] text-[#FFFFFF] hover:bg-[#E63946]`}>
              <Link2 size={16} /> Generate Link
            </button>
            <button type="button" onClick={copyLink} disabled={!generated}
              className={`${btnBase} flex-1 border border-[#D0182B] text-[#D0182B] hover:bg-[#D0182B]/5`}>
              <Copy size={16} /> Copy Link Only
            </button>
            <button type="button" onClick={copyMessage} disabled={!generated}
              className={`${btnBase} flex-1 border border-[#D0182B] text-[#D0182B] hover:bg-[#D0182B]/5`}>
              <MessageSquareText size={16} /> Copy Full Message
            </button>
          </div>
        </form>

        {generated && (
          <div className="mt-10 flex flex-col gap-6">
            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase mb-2">Generated Link</p>
              <a href={generated.link} target="_blank" rel="noopener noreferrer"
                className="block break-all bg-[#0B0B0B] border border-[#A4161A]/40 px-4 py-3 text-[#D0182B] underline">
                {generated.link}
              </a>
            </div>

            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase mb-2">Greeting</p>
              <p className="font-serif text-2xl text-[#D0182B]">{buildGreeting(generated.displayName)}</p>
            </div>

            <div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase mb-2">Message Preview</p>
              <pre className="whitespace-pre-wrap break-words bg-[#0B0B0B] border border-[#A4161A]/40 px-4 py-4 font-sans text-sm leading-relaxed">
                {generated.message}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
