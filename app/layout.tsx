import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SiteStats } from '@/components/site-stats';
import './globals.css';

// All fonts are self-hosted, so a build never depends on Google Fonts.
// Oswald and Public Sans are the same files the static site uses.
const oswald = localFont({
  src: '../public/assets/fonts/oswald.woff2',
  weight: '200 700',
  variable: '--font-oswald',
  display: 'swap',
});

const publicSans = localFont({
  src: '../public/assets/fonts/public-sans.woff2',
  weight: '100 900',
  variable: '--font-public-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../public/assets/fonts/jetbrains-mono.woff2',
  weight: '400 600',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const description =
  "BJJ gym software and member app for US jiu-jitsu academies: confirmed check-ins, IBJJF belt tracking, waivers, technique videos and your gym's own logo.";

export const metadata: Metadata = {
  metadataBase: new URL('https://bjj-us.com'),
  title: 'BJJ Gym Software & Member App for Jiu-Jitsu Academies | BJJ-US',
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'BJJ-US',
    url: '/',
    title: 'BJJ Gym Software & Member App for Jiu-Jitsu Academies | BJJ-US',
    description,
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  themeColor: '#0E0E11',
};

// The app's sign-up email (Supabase) sends members back to bjj-us.com once
// they confirm, with their login after the # (#access_token=…) or an error
// (#error_code=…). Send them to /confirmed/, which says what to do next.
// location.replace drops the address with the login from the history; the
// login itself is never passed on.
const AUTH_RETURN = `(function () {
  var h = location.hash;
  if (!/(^|[#&])(access_token|error_code)=/.test(h)) return;
  var status = /(^|[#&])access_token=/.test(h) ? '' : /error_code=otp_expired/.test(h) ? '?status=expired' : '?status=failed';
  location.replace('/confirmed/' + status);
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${oswald.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: AUTH_RETURN }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0E0E11] text-zinc-100 antialiased selection:bg-[#E63946]/30 selection:text-white"
      >
        {children}
        <SiteStats />
      </body>
    </html>
  );
}
