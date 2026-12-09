import type { Metadata } from 'next';
import CrashCoursePopup from '@/components/CrashCoursePopup';
import './globals.css';

export const metadata: Metadata = {
  title: 'MYBOLI Coaching Classes | Marathi & Sanskrit Coaching Akola',
  description: 'Specialised Marathi and Sanskrit programmes for school students in Akola with 26+ years of teaching experience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CrashCoursePopup />
        {children}
      </body>
    </html>
  );
}
