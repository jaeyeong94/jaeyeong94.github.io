import { Hahmlet, IBM_Plex_Mono, IBM_Plex_Sans_KR } from 'next/font/google';

// Korean glyphs come in Google's unicode-range slices, which next/font self-hosts; there is no
// korean subset to preload, so every family loads on demand (preload: false).
const sans = IBM_Plex_Sans_KR({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  preload: false,
  variable: '--font-plex-sans',
});
// Headline, section titles and the case-study title only.
const serif = Hahmlet({ weight: '500', subsets: ['latin'], preload: false, variable: '--font-hahmlet' });
// Dates only.
const mono = IBM_Plex_Mono({ weight: '400', subsets: ['latin'], preload: false, variable: '--font-plex-mono' });

// On <html>: globals.css reads these variables from :root.
export const fontVariables = `${sans.variable} ${serif.variable} ${mono.variable}`;
