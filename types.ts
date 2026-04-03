export interface EventDetails {
  name: string;
  eventNumber: string;
  subHeadline?: string;
  city: string;
  country: string;
  date: string;
  venue: string;
  language: 'Spanish' | 'English' | 'Portuguese';
  promotionType: 'Ticket Sales' | 'Certification Sales' | string;
  flag: string;
  selectedEventId: string;
  certifications: string[]; // List of selected certification strings
  extraInstructions?: string;
}

export interface GeneratedImage {
  id: string;
  sourceFileId: string;
  originalName: string;
  imageUrl: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  error?: string;
  regenerationReason?: string;
  customPrompt?: string;
}

export interface UploadedFile {
  id: string;
  file: File;
  previewUrl: string;
}

export interface EventPreset {
  id: string;
  name: string;
  eventNumber: string;
  subHeadline?: string;
  country: string;
  city: string;
  date: string;
  venue: string;
  flag: string;
  certifications: string[];
}

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}
