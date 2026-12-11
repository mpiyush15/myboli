import type { Metadata } from 'next';
import PrayasCampPage from '@/components/PrayasCampPage';

export const metadata: Metadata = {
  title: 'Mission SSC – 2027 · PRAYAS Level 2 Camp | MYBOLI Coaching Classes',
  description:
    'PRAYAS Level 2 — The Board Mastery Series at MYBOLI Coaching Classes, Akola. 13th & 20th December 2026 (Sundays), 2 PM to 5 PM. Rewritten Board answer sheets, expert faculty guidance, doubt sessions, answer writing tips & snacks included.',
};

export default function CampPage() {
  return <PrayasCampPage />;
}
