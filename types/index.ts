export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export interface TreatmentInfoSection {
  heading: string;
  body: string;
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentDTO {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl?: string;
  imagePublicId?: string;
  icon: string;
  benefits: string[];
  infoSections: TreatmentInfoSection[];
  faqs: TreatmentFAQ[];
  seoTitle?: string;
  seoDescription?: string;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DoctorDTO {
  _id: string;
  name: string;
  slug: string;
  qualification: string;
  specialisation: string;
  bio: string;
  imageUrl?: string;
  imagePublicId?: string;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryItemDTO {
  _id: string;
  title: string;
  description?: string;
  category: string;
  imageUrl: string;
  imagePublicId?: string;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AppointmentNotifications {
  clinicEmailSent: boolean;
  patientEmailSent: boolean;
  clinicWhatsAppSent: boolean;
  lastError?: string;
}

export interface AppointmentDTO {
  _id: string;
  appointmentId: string;
  patientName: string;
  phone: string;
  email?: string;
  treatment: string;
  treatmentSlug?: string;
  doctor?: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // e.g., "10:00 AM"
  message?: string;
  status: AppointmentStatus;
  notes?: string;
  notifications?: AppointmentNotifications;
  createdAt?: string;
  updatedAt?: string;
}

export interface WorkingHoursEntry {
  days: string;
  hours: string;
}

export interface WhyChooseUsItem {
  icon: string;
  title: string;
  description: string;
}

export interface WebsiteSettingsDTO {
  key: string;
  businessName: string;
  tagline: string;
  addressLines: string[];
  fullAddress: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  workingHours: WorkingHoursEntry[];
  googleBusinessUrl: string;
  googleMapsEmbedUrl: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    linkedin?: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageUrl: string;
    trustIndicators: string[];
  };
  about: {
    eyebrow: string;
    headline: string;
    description: string;
    secondaryDescription: string;
    highlights: string[];
    imageUrl: string;
  };
  whyChooseUs: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: WhyChooseUsItem[];
  };
  cta: {
    headline: string;
    description: string;
    buttonLabel: string;
  };
  footer: {
    description: string;
    copyrightText: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
  };
  appointmentSlots: {
    weekday: string[];
    sunday: string[];
    slotDurationLabel: string;
  };
  notifications: {
    clinicEmailNotifications: boolean;
    patientEmailNotifications: boolean;
    whatsappNotifications: boolean;
  };
}
