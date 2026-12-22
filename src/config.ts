// Central place for all invitation details. Every section reads from here.
export const WEDDING = {
  eventTitle: 'Engagement Night',
  groom: {
    name: 'Pushpika Tharanga',
    firstName: 'Pushpika',
    parents: 'Son of Weththasingha Arachchige',
  },
  bride: {
    name: 'Isuri Kanchana',
    firstName: 'Isuri',
    parents: 'Daughter of Gamage',
  },
  monogram: 'P&I',
  // ISO date-time of the start of the function (Sri Lanka time)
  startISO: '2027-03-11T16:30:00+05:30',
  dayName: 'Thursday',
  day: '11',
  month: 'March',
  year: '2027',
  dateLong: '11 March 2027',
  dateShort: '11 · 03 · 2027',
  startTime: '4:30 PM',
  endTime: '11:00 PM',
  timeRange: '4:30 PM – 11:00 PM',
  venue: {
    name: 'Ceylon Oasis',
    address: 'Sri Jinarathana Mawatha, Meepe, Habaraduwa',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Ceylon Oasis, Sri Jinarathana Mawatha, Meepe, Habaraduwa'),
  },
} as const;

// Google Apps Script Web App URL (RSVP + Wishes -> Google Sheet)
export const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxZp3BsFhkvB95XjgdISJqZVLM43wwtLSck54UPJncv0rtXPGbLbd9JYbqC7eKERYVz/exec';

/** Send a row to the Google Sheet via the Apps Script web app. */
export async function submitToSheet(sheet: 'RSVP' | 'WISHES', data: Record<string, string>) {
  if (!APPS_SCRIPT_URL) {
    throw new Error('Apps Script URL is not configured');
  }
  const body = new URLSearchParams({ sheet, ...data });
  // no-cors: Apps Script does not return CORS headers for POST; the request still reaches the sheet.
  await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body });
}

/** Reads the guest display name from the URL path: /{encoded display name} */
export function getGuestNameFromPath(): string {
  const raw = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!raw || raw.toLowerCase() === 'admin' || raw.includes('/')) return '';
  try {
    return decodeURIComponent(raw).replace(/\s+/g, ' ').trim().slice(0, 80);
  } catch {
    return '';
  }
}
