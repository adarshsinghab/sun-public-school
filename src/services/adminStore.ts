import { PUBLIC_DOCUMENTS, PublicDocument } from '../data/documentsData';
import {
  GalleryImageItem,
  InquiryLead,
  AnnouncementItem,
  CircularNoticeItem,
  SchoolSettings,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_CIRCULAR_NOTICES,
  DEFAULT_INQUIRIES,
  DEFAULT_SETTINGS
} from './defaultData';

const STORAGE_KEYS = {
  GALLERY: 'sps_gallery_v1',
  DOCUMENTS: 'sps_documents_v1',
  INQUIRIES: 'sps_inquiries_v1',
  ANNOUNCEMENTS: 'sps_announcements_v1',
  NOTICES: 'sps_notices_v1',
  SETTINGS: 'sps_settings_v1',
  AUTH: 'sps_auth_session_v1',
  ADMIN_PASS: 'sps_admin_credential_v1'
};

type Listener = () => void;

class AdminStoreService {
  private listeners: Set<Listener> = new Set();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error('Error in AdminStore listener', err);
      }
    });
  }

  // Safe localStorage helper
  private getItem<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      if (!item) return defaultValue;
      return JSON.parse(item);
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
      this.notify();
    } catch (err) {
      console.error(`Error saving to localStorage [${key}]`, err);
    }
  }

  // ==================== AUTHENTICATION ====================
  public isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    const session = sessionStorage.getItem(STORAGE_KEYS.AUTH);
    if (session === 'true') return true;
    const local = localStorage.getItem(STORAGE_KEYS.AUTH);
    return local === 'true';
  }

  public getAdminPassword(): string {
    return this.getItem<string>(STORAGE_KEYS.ADMIN_PASS, 'sunpublic2026');
  }

  public login(username: string, pass: string, remember: boolean = true): { success: boolean; message?: string } {
    const validUser = 'admin';
    const currentPass = this.getAdminPassword();

    if (username.trim().toLowerCase() === validUser && pass === currentPass) {
      sessionStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      if (remember) {
        localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      }
      this.notify();
      return { success: true };
    }
    return { success: false, message: 'Invalid administrative username or security password.' };
  }

  public logout(): void {
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);
    localStorage.removeItem(STORAGE_KEYS.AUTH);
    this.notify();
  }

  public changePassword(oldPass: string, newPass: string): { success: boolean; message: string } {
    const current = this.getAdminPassword();
    if (oldPass !== current) {
      return { success: false, message: 'Current password does not match.' };
    }
    if (!newPass || newPass.trim().length < 6) {
      return { success: false, message: 'New password must be at least 6 characters long.' };
    }
    this.setItem(STORAGE_KEYS.ADMIN_PASS, newPass.trim());
    return { success: true, message: 'Administrative password updated successfully.' };
  }

  // ==================== GALLERY ====================
  public getGalleryImages(): GalleryImageItem[] {
    return this.getItem<GalleryImageItem[]>(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY_IMAGES);
  }

  public addGalleryImage(image: Omit<GalleryImageItem, 'id'>): GalleryImageItem {
    const images = this.getGalleryImages();
    const newImage: GalleryImageItem = {
      ...image,
      id: `gal-${Date.now()}`
    };
    // Prepend or add to list
    const updated = [newImage, ...images];
    this.setItem(STORAGE_KEYS.GALLERY, updated);
    return newImage;
  }

  public updateGalleryImage(id: string, updates: Partial<GalleryImageItem>): void {
    const images = this.getGalleryImages();
    const updated = images.map((img) => (img.id === id ? { ...img, ...updates } : img));
    this.setItem(STORAGE_KEYS.GALLERY, updated);
  }

  public deleteGalleryImage(id: string): void {
    const images = this.getGalleryImages();
    const updated = images.filter((img) => img.id !== id);
    this.setItem(STORAGE_KEYS.GALLERY, updated);
  }

  public reorderGalleryImages(reorderedImages: GalleryImageItem[]): void {
    this.setItem(STORAGE_KEYS.GALLERY, reorderedImages);
  }

  public moveGalleryImage(index: number, direction: 'up' | 'down'): void {
    const images = [...this.getGalleryImages()];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    const temp = images[index];
    images[index] = images[targetIndex];
    images[targetIndex] = temp;
    this.setItem(STORAGE_KEYS.GALLERY, images);
  }

  // ==================== MANDATORY DOCUMENTS ====================
  public getDocuments(): PublicDocument[] {
    return this.getItem<PublicDocument[]>(STORAGE_KEYS.DOCUMENTS, PUBLIC_DOCUMENTS);
  }

  public addDocument(doc: Omit<PublicDocument, 'id'>): PublicDocument {
    const docs = this.getDocuments();
    const newDoc: PublicDocument = {
      ...doc,
      id: `doc-${Date.now()}`
    };
    const updated = [newDoc, ...docs];
    this.setItem(STORAGE_KEYS.DOCUMENTS, updated);
    return newDoc;
  }

  public updateDocument(id: string, updates: Partial<PublicDocument>): void {
    const docs = this.getDocuments();
    const updated = docs.map((d) => (d.id === id ? { ...d, ...updates } : d));
    this.setItem(STORAGE_KEYS.DOCUMENTS, updated);
  }

  public deleteDocument(id: string): void {
    const docs = this.getDocuments();
    const updated = docs.filter((d) => d.id !== id);
    this.setItem(STORAGE_KEYS.DOCUMENTS, updated);
  }

  // ==================== INQUIRIES & LEADS ====================
  public getInquiries(): InquiryLead[] {
    const raw = this.getItem<InquiryLead[]>(STORAGE_KEYS.INQUIRIES, DEFAULT_INQUIRIES);
    // Purge any legacy dummy seeds for pure production zero-state
    const clean = raw.filter((lead) => !lead.id.startsWith('inq-seed-'));
    if (clean.length !== raw.length) {
      this.setItem(STORAGE_KEYS.INQUIRIES, clean);
    }
    return clean;
  }

  public addInquiry(inquiry: Omit<InquiryLead, 'id' | 'createdAt' | 'status'>): InquiryLead {
    const inquiries = this.getInquiries();
    const newLead: InquiryLead = {
      ...inquiry,
      id: `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    const updated = [newLead, ...inquiries];
    this.setItem(STORAGE_KEYS.INQUIRIES, updated);
    return newLead;
  }

  public updateInquiryStatus(id: string, status: InquiryLead['status']): void {
    const inquiries = this.getInquiries();
    const updated = inquiries.map((item) => (item.id === id ? { ...item, status } : item));
    this.setItem(STORAGE_KEYS.INQUIRIES, updated);
  }

  public updateInquiryNotes(id: string, notes: string): void {
    const inquiries = this.getInquiries();
    const updated = inquiries.map((item) => (item.id === id ? { ...item, notes } : item));
    this.setItem(STORAGE_KEYS.INQUIRIES, updated);
  }

  public deleteInquiry(id: string): void {
    const inquiries = this.getInquiries();
    const updated = inquiries.filter((item) => item.id !== id);
    this.setItem(STORAGE_KEYS.INQUIRIES, updated);
  }

  public exportInquiriesToCSV(): void {
    const inquiries = this.getInquiries();
    if (inquiries.length === 0) {
      alert('No inquiries found to export.');
      return;
    }

    const headers = [
      'Lead ID',
      'Date & Time',
      'Source Form',
      'Status',
      'Parent Name',
      'Phone Number',
      'Email Address',
      'Student Name',
      'Grade/Class',
      'Stream',
      'Boarding Preference',
      'Preferred Visit Date',
      'Message',
      'Internal Notes'
    ];

    const rows = inquiries.map((lead) => [
      `"${lead.id}"`,
      `"${new Date(lead.createdAt).toLocaleString()}"`,
      `"${lead.source}"`,
      `"${lead.status.toUpperCase()}"`,
      `"${lead.parentName.replace(/"/g, '""')}"`,
      `"${lead.phone.replace(/"/g, '""')}"`,
      `"${(lead.email || '').replace(/"/g, '""')}"`,
      `"${(lead.studentName || '').replace(/"/g, '""')}"`,
      `"${(lead.grade || '').replace(/"/g, '""')}"`,
      `"${(lead.stream || '').replace(/"/g, '""')}"`,
      `"${(lead.boardingPreference || '').replace(/"/g, '""')}"`,
      `"${(lead.preferredDate || '').replace(/"/g, '""')}"`,
      `"${(lead.message || '').replace(/"/g, '""')}"`,
      `"${(lead.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `sun_public_school_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // ==================== ANNOUNCEMENTS TICKER ====================
  public getAnnouncements(): AnnouncementItem[] {
    return this.getItem<AnnouncementItem[]>(STORAGE_KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
  }

  public addAnnouncement(text: string): void {
    const list = this.getAnnouncements();
    const newItem: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      text: text.trim(),
      active: true,
      priority: list.length + 1
    };
    this.setItem(STORAGE_KEYS.ANNOUNCEMENTS, [...list, newItem]);
  }

  public updateAnnouncement(id: string, updates: Partial<AnnouncementItem>): void {
    const list = this.getAnnouncements();
    const updated = list.map((item) => (item.id === id ? { ...item, ...updates } : item));
    this.setItem(STORAGE_KEYS.ANNOUNCEMENTS, updated);
  }

  public deleteAnnouncement(id: string): void {
    const list = this.getAnnouncements();
    this.setItem(STORAGE_KEYS.ANNOUNCEMENTS, list.filter((i) => i.id !== id));
  }

  // ==================== CIRCULAR NOTICES ====================
  public getCircularNotices(): CircularNoticeItem[] {
    return this.getItem<CircularNoticeItem[]>(STORAGE_KEYS.NOTICES, DEFAULT_CIRCULAR_NOTICES);
  }

  public addCircularNotice(notice: Omit<CircularNoticeItem, 'id'>): void {
    const list = this.getCircularNotices();
    const newItem: CircularNoticeItem = {
      ...notice,
      id: `not-${Date.now()}`
    };
    this.setItem(STORAGE_KEYS.NOTICES, [newItem, ...list]);
  }

  public updateCircularNotice(id: string, updates: Partial<CircularNoticeItem>): void {
    const list = this.getCircularNotices();
    const updated = list.map((item) => (item.id === id ? { ...item, ...updates } : item));
    this.setItem(STORAGE_KEYS.NOTICES, updated);
  }

  public deleteCircularNotice(id: string): void {
    const list = this.getCircularNotices();
    this.setItem(STORAGE_KEYS.NOTICES, list.filter((i) => i.id !== id));
  }

  // ==================== SETTINGS ====================
  public getSettings(): SchoolSettings {
    return this.getItem<SchoolSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  }

  public updateSettings(updates: Partial<SchoolSettings>): void {
    const current = this.getSettings();
    this.setItem(STORAGE_KEYS.SETTINGS, { ...current, ...updates });
  }
}

export const adminStore = new AdminStoreService();

// Custom React hook for easy store consumption
import { useState, useEffect } from 'react';

export function useAdminStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return adminStore.subscribe(() => {
      setTick((t) => t + 1);
    });
  }, []);

  return adminStore;
}

