export type AnnouncementCategory = 'Duyuru' | 'Kampanya' | 'Fırsat' | 'Güncelleme';

export type AttachmentFileType = 'pdf' | 'word' | 'image';

export interface AttachmentFile {
  id: string;
  fileName: string;
  fileType: AttachmentFileType;
  fileSizeKb: number;
  url: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: AnnouncementCategory;
  coverUrl: string;
  publishedAt: string;
  isPinned?: boolean;
  attachments: AttachmentFile[];
}

export interface CreateAnnouncementInput {
  title: string;
  summary: string;
  content: string;
  category: AnnouncementCategory;
  coverUrl?: string;
  isPinned?: boolean;
  attachments: Omit<AttachmentFile, 'id'>[];
}
