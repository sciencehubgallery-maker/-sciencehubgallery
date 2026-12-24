import type { EnquiryPayload } from '../data/academyData';

export type { EnquiryPayload };

export function buildWhatsAppUrl(
  whatsappNumber?: string,
  customMessage?: string
): string {
  if (!whatsappNumber) {
    return '#';
  }
  const defaultMessage =
    'Hello Science Gallery Hub, I would like to enquire about Physics, Chemistry & Maths tutoring.';
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${whatsappNumber}?text=${text}`;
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
