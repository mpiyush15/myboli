// MYBOLI Coaching Classes official WhatsApp number (+91 93702 60591)
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') || '919370260591';
export const WHATSAPP_DISPLAY = '+91 93702 60591';

export interface WhatsAppEnquiryData {
  studentName: string;
  phone: string;
  studentClass: string;
  courseName: string;
  schoolOrCity?: string;
  preferredContact?: string;
}

export function buildWhatsAppEnquiryUrl(data: WhatsAppEnquiryData): string {
  const lines = [
    'Hello MYBOLI Coaching Classes,',
    'I would like to enquire for admission:',
    '',
    `Course: ${data.courseName}`,
    `Student Name: ${data.studentName.trim()}`,
    `Mobile Number: ${data.phone.trim()}`,
    `Class: ${data.studentClass}`,
  ];

  if (data.schoolOrCity?.trim()) {
    lines.push(`School / City: ${data.schoolOrCity.trim()}`);
  }
  if (data.preferredContact?.trim()) {
    lines.push(`Preferred Contact: ${data.preferredContact.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface CampBookingData {
  studentName: string;
  phone: string;
  schoolName?: string;
  medium?: string;
}

export function buildCampWhatsAppUrl(data: CampBookingData): string {
  const lines = [
    'Hello MYBOLI Coaching Classes,',
    'I would like to book a seat for MISSION SSC - 2027 · PRAYAS Level 2 Camp (The Board Mastery Series):',
    '',
    'Camp Dates: 13th & 20th December 2026 (Sundays), 2 PM to 5 PM',
    'Venue: MYBOLI Coaching Classes, Akola',
    'Fee Offer: Early-Bird ₹1,000/- (Book by 11th Dec; Regular ₹1,500/-)',
    '',
    `Student Name: ${data.studentName.trim()}`,
    `Mobile Number: ${data.phone.trim()}`,
  ];

  if (data.schoolName?.trim()) {
    lines.push(`School Name: ${data.schoolName.trim()}`);
  }
  if (data.medium?.trim()) {
    lines.push(`Board / Medium: ${data.medium.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
