export type ContactRequestType = 'Şikayet' | 'Öneri' | 'Destek';

export type ContactMessageStatus = 'Yeni' | 'İncelendi' | 'Yanıtlandı';

export interface ContactMessage {
  id: string;
  subject: string;
  senderName: string;
  senderEmail: string;
  type: ContactRequestType;
  message: string;
  recipientEmail: string;
  status: ContactMessageStatus;
  replyText?: string;
  repliedAt?: string;
  createdAt: string;
}

export interface CreateContactMessageInput {
  subject: string;
  senderName: string;
  senderEmail: string;
  type: ContactRequestType;
  message: string;
}
