import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppBubble from '@/components/WhatsAppBubble';
import ClientEffects from '@/components/ClientEffects';

export const metadata = {
  title: 'bNg — Give Time. Earn Value. Change India. | Barter & Green Foundation',
  description:
    "India's first community barter economy NGO. Donate your time & skills, earn Barter Credits, redeem for Solar Panels, EV Cycles & more. Join bNg today — free!",
  openGraph: {
    title: 'bNg — Barter & Green Foundation',
    description:
      'No money required. Contribute time. Earn Barter Credits. Change India.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&family=Noto+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppBubble />
        <ClientEffects />
      </body>
    </html>
  );
}
