export type Locale = "vi" | "en";

export type BrandMode = "company" | "personal";

export type ThemePresetId = "eco-agri" | "dark-luxury" | "ocean-logistics" | "custom";

export interface ThemeConfig {
  presetId: ThemePresetId;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
}

export interface SocialLinks {
  whatsapp: string;
  zalo: string;
  facebook: string;
  linkedin: string;
  instagram: string;
  youtube: string;
  tiktok: string;
}

export interface AboutStat {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  labelVi: string;
  labelEn: string;
}

export interface AboutConfig {
  eyebrowVi: string;
  eyebrowEn: string;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
  missionVi: string;
  missionEn: string;
  imageUrl: string;
  secondaryImage1?: string;
  secondaryImage2?: string;
  stats: AboutStat[];
}

export interface CustomSocialLink {
  id: string;
  label: string;
  url: string;
}

export interface BrandConfig {
  mode: BrandMode;
  name: string;
  shortName: string;
  taglineVi: string;
  taglineEn: string;
  logoUrl: string;
  heroHeadlineVi: string;
  heroHeadlineEn: string;
  heroSubtitleVi: string;
  heroSubtitleEn: string;
  heroImageUrl: string;
  contactEmail: string;
  contactPhone: string;
  contactAddressVi: string;
  contactAddressEn: string;
  contactPerson: string;
  whatsappOrZalo: string;
  taxOrLicense: string;
  socials: SocialLinks;
  customSocials?: CustomSocialLink[];
}

export interface SectionVisibility {
  featured: boolean;
  about: boolean;
  collections: boolean;
  logistics: boolean;
  certifications: boolean;
  news: boolean;
}

export interface Collection {
  id: string;
  nameVi: string;
  nameEn: string;
  descriptionVi: string;
  descriptionEn: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  collectionId: string;
  origin: string;
  packagingSpec: string;
  moq: string;
  priceLabel: string;
  imageUrl: string;
  gallery?: string[];
  description: string;
  descriptionEn?: string;
  featured: boolean;
  specs?: {
    moisture?: string;
    shelfLife?: string;
    hsCode?: string;
    portOfLoading?: string;
  };
}

export interface CartItem {
  productId: string;
  quantity: string;
  note?: string;
}

export type RfqStatus = "New" | "Quoted" | "Closed";

export interface RfqInquiry {
  id: string;
  createdAt: string;
  status: RfqStatus;
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  destinationPort: string;
  incoterms: string;
  message: string;
  items: {
    productId: string;
    productName: string;
    quantity: string;
    moq: string;
  }[];
}

export interface SiteConfig {
  theme: ThemeConfig;
  brand: BrandConfig;
  about: AboutConfig;
  sections: SectionVisibility;
  logisticsImages: string[];
  newsImages: string[];
  collections: Collection[];
  products: Product[];
  inquiries: RfqInquiry[];
}
