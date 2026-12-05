export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  faIcon: string;
  specs: string[];
  minOrder: string;
  leadTime: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: 'kaos' | 'seragam' | 'topi' | 'jaket';
  categoryLabel: string;
  client: string;
  material: string;
  imageUrl: string;
  description: string;
  qty: string;
}

export interface PriceItem {
  id: string;
  category: string;
  startingPrice: number;
  priceFormatted: string;
  material: string;
  finishing: string;
  minOrder: string;
  leadTime: string;
  isPopular?: boolean;
}

export interface WhyUsPoint {
  id: string;
  title: string;
  highlight: string;
  description: string;
  faIcon: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  companyName: string;
  role: string;
  logoText: string;
  logoSubtext: string;
  logoIcon: string;
  rating: number;
  quote: string;
  orderInfo: string;
}
