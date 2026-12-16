import { CONTACT_INFO } from '../data/academyData';

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Hello Science Gallery Hub, I would like to enquire about Science & Maths tutoring.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`;
}

export interface EnquiryPayload {
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  gradeLevel: string;
  subject: string;
  lessonType: string;
  message: string;
}

export function buildEnquiryWhatsAppMessage(data: EnquiryPayload): string {
  const lines = [
    '*Science Gallery Hub – New Student Enquiry*',
    `• Student Name: ${data.studentName}`,
    `• Parent/Guardian: ${data.parentName}`,
    `• Email: ${data.email}`,
    `• Phone: ${data.phone}`,
    `• Grade / Level: ${data.gradeLevel}`,
    `• Subject: ${data.subject}`,
    `• Preferred Lesson Type: ${data.lessonType}`,
  ];
  if (data.message.trim()) {
    lines.push(`• Message: ${data.message.trim()}`);
  }
  return lines.join('\n');
}
