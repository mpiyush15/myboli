import type { Metadata } from 'next';
import CrashCoursePopup from '@/components/CrashCoursePopup';
import './globals.css';

export const metadata: Metadata = {
  title: 'MYBOLI Coaching Classes | CBSE Class 10 Online Sanskrit Crash Course (2026–27)',
  description:
    '45-Day Online Sanskrit Crash Course (15 Dec – 30 Jan) for CBSE Class 10 Board Exam 2026–27. Complete coverage of व्याकरणम्, रचनात्मक लेखनम् & पद्यांश with live classes, recordings, PDF notes, and weekly mock tests.',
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
