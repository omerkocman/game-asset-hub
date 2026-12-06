import type { ContactMessage, ContactMessageStatus, CreateContactMessageInput } from 'src/types';

import { apiFetch } from './api-client';
import { notificationService } from './notification.service';

const STORAGE_KEY = 'forgepixel_contact_messages_v2';
export const SUPPORT_REPRESENTATIVE_EMAIL = 'destek@forgepixel.io';

const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    subject: 'Godot 4.4 shader örnek sahnesi talebi',
    senderName: 'Emre Karaca',
    senderEmail: 'emre.karaca@ornek.com',
    type: 'Öneri',
    message:
      'Stilize Büyü VFX paketine Godot 4.4 için örnek proje klasörü eklenirse çok faydalı olur.',
    recipientEmail: SUPPORT_REPRESENTATIVE_EMAIL,
    status: 'İncelendi',
    createdAt: '2026-12-03T15:20:00Z',
  },
];

function hasLocalStorage(): boolean {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

function readStorage(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MESSAGES));
      return INITIAL_MESSAGES;
    }
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return INITIAL_MESSAGES;
  }
}

function writeStorage(items: ContactMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

export const contactService = {
  async getAll(): Promise<ContactMessage[]> {
    if (hasLocalStorage()) {
      const items = readStorage();
      return [...items].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    try {
      const items = await apiFetch<ContactMessage[]>('/api/contact');
      writeStorage(items);
      return items;
    } catch {
      const items = readStorage();
      return [...items].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
  },

  async create(input: CreateContactMessageInput): Promise<ContactMessage> {
    const items = await this.getAll();
    const newItem: ContactMessage = {
      id: `msg-${Date.now()}`,
      subject: input.subject,
      senderName: input.senderName,
      senderEmail: input.senderEmail,
      type: input.type,
      message: input.message,
      recipientEmail: SUPPORT_REPRESENTATIVE_EMAIL,
      status: 'Yeni',
      createdAt: new Date().toISOString(),
    };
    writeStorage([newItem, ...items]);
    notificationService.push({
      type: 'message',
      title: `Yeni ${newItem.type}: ${newItem.subject}`,
      description: `${newItem.senderName} yeni bir bildirim gönderdi.`,
      href: '/admin?tab=messages',
    });
    return newItem;
  },

  async updateStatus(id: string, status: ContactMessageStatus): Promise<void> {
    const items = (await this.getAll()).map((item) => (item.id === id ? { ...item, status } : item));
    writeStorage(items);
  },

  async reply(id: string, replyText: string): Promise<void> {
    const items = (await this.getAll()).map((item) =>
      item.id === id
        ? {
            ...item,
            status: 'Yanıtlandı' as ContactMessageStatus,
            replyText: replyText.trim(),
            repliedAt: new Date().toISOString(),
          }
        : item
    );
    writeStorage(items);
  },

  async remove(id: string): Promise<void> {
    const items = (await this.getAll()).filter((item) => item.id !== id);
    writeStorage(items);
  },
};
