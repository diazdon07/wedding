export interface WeddingConfig {
  brideName: string;
  groomName: string;
  weddingDate: string; // ISO date string e.g. "2027-09-18T16:00:00"
  tagline: string;
  ceremonyVenue: string;
  ceremonyAddress: string;
  ceremonyTime: string;
  /** QR image that opens the ceremony location. Leave empty until the image is added. */
  ceremonyQr?: string;
  receptionVenue: string;
  receptionAddress: string;
  receptionTime: string;
  /** QR image that opens the reception location. Leave empty until the image is added. */
  receptionQr?: string;
  dressCode: string;
  /** Photo showing what guests should wear. Leave empty until the image is added. */
  attireImage?: string;
  /** Longer note shown with the what-to-wear photo. */
  attireDescription?: string;
  heroQuote: string;
  heroQuoteAuthor?: string;
  /** YouTube link, or a direct audio file URL such as an .mp3. */
  musicUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  category: 'all' | 'ceremony' | 'reception' | 'engagement' | 'moments';
  date?: string;
  likes: number;
  isGuestUpload?: boolean;
}

export interface GuestWish {
  id: string;
  author: string;
  relation: string;
  message: string;
  date: string;
}

export interface ScheduleEvent {
  time: string;
  title: string;
  location: string;
  description: string;
  dressCodeNote?: string;
}

export interface WeddingParent {
  role: string;
  name: string;
}

export interface WeddingPartyMember {
  name: string;
  role: string;
  side: 'bride' | 'groom';
  description?: string;
}
