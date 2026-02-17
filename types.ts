
export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  videoUrl: string; // Legacy/Default URL
  serverUrls: string[]; // URLs for Server 1, 2, 3, 4, 5
  rating: number;
  category: string;
  releaseYear: number;
  createdAt: number;
  telegramUrl?: string;
}

export type AdminTab = 'list' | 'add' | 'edit';
