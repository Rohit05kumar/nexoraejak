export type ProjectCategory =
  | 'Restaurants'
  | 'Business'
  | 'E-commerce'
  | 'Portfolio'
  | 'Creative'
  | 'Landing Pages';

export type TemplateCategoryGroup =
  | 'Restaurant'
  | 'Business'
  | 'E-commerce'
  | 'Personal'
  | 'Other';

export type BudgetRange =
  | 'Under ₹2,000'
  | '₹2,000–₹5,000'
  | '₹5,000–₹10,000'
  | '₹10,000–₹20,000'
  | '₹20,000+';

export type EnquiryStatus = 'New' | 'Contacted' | 'Proposal Sent' | 'Closed';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  thumbnailUrl: string;
  liveDemoUrl: string;
  features: string[];
  isFeatured: boolean;
  isDemoConcept: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt?: string;
  /** Visual mockup theme key when custom image URL is empty */
  mockupVariant?: string;
}

export interface TemplatePalette {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
}

export interface WebsiteTemplate {
  id: string;
  slug: string;
  name: string;
  categoryGroup: TemplateCategoryGroup;
  subCategory: string;
  shortDescription: string;
  previewImageUrl: string;
  previewUrl: string;
  themePalette: TemplatePalette;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  features: string[];
  layoutStyle:
    | 'luxury-dining'
    | 'artisan-cafe'
    | 'craft-burger'
    | 'bakery'
    | 'corporate'
    | 'agency'
    | 'real-estate'
    | 'construction'
    | 'fashion'
    | 'electronics'
    | 'beauty'
    | 'photographer'
    | 'freelancer'
    | 'gym'
    | 'travel'
    | 'event';
}

export interface Enquiry {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  whatsappNumber: string;
  websiteType: string;
  selectedTemplate: string;
  budget: BudgetRange;
  projectDescription: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'owner';
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  contactEmail: string;
  whatsappNumber: string;
  location: string;
  siteUrl: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  suitableFor: string[];
  features: string[];
  demoPath: string;
  demoLabel: string;
}
