export type Language = 'en' | 'si';

export type VehicleCategory = string;

export type FilterCategory = 'All' | string;

export type BrandFilter = 'All' | string;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type ImageDisplayStyle = 'cutout' | 'scene';

export interface ShowroomCategoryRecord {
  id: string;
  titleEn: string;
  titleSi: string;
  subtitleEn: string;
  subtitleSi: string;
  descriptionEn?: string;
  descriptionSi?: string;
  image: string;
  imageStyle?: ImageDisplayStyle;
  isVehicleCategory: boolean;
  sortOrder: number;
}

export interface VehicleSpecs {
  engine: string;
  transmission: string;
  keyFeature: string;
  warranty: string;
}

export interface Vehicle {
  id: string;
  sku: string;
  name: string;
  type: VehicleCategory;
  brand: string;
  price: string;
  priceNumeric: number;
  availability: 'In Stock' | 'Pre-Order';
  isVehicle: boolean;
  variants: string[];
  image: string;
  imageStyle?: ImageDisplayStyle;
  summary: string;
  highlights: string[];
  specs: VehicleSpecs;
}

export interface CartItem {
  key: string;
  productId: string;
  sku: string;
  name: string;
  type: VehicleCategory;
  brand: string;
  variant: string;
  unitPrice: number;
  quantity: number;
  image: string;
  imageStyle?: ImageDisplayStyle;
  isVehicle: boolean;
}

export interface CategoryHighlight {
  id: string;
  title: string;
  description: string;
  category: VehicleCategory;
  searchHint?: string;
  image: string;
  imageStyle?: ImageDisplayStyle;
}

export interface ContactConfig {
  p1: string;
  p2: string;
  wa: string;
}

export interface ShowroomService {
  index: string;
  title: string;
  description: string;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface FirestoreOrderRecord {
  id: string;
  orderNumber: string;
  customerUid: string;
  customerName: string;
  phone: string;
  address: string;
  town: string;
  fulfillment: 'pickup' | 'delivery';
  paymentMethod: 'Cash on Delivery' | 'Bank Transfer' | 'Vehicle Leasing Plan';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAtLabel?: string;
}

export interface ServiceBookingRecord {
  id: string;
  bookingRef: string;
  customerUid: string;
  customerName: string;
  phone: string;
  vehicleCategory: string;
  vehicleModel: string;
  plateOrChassis?: string;
  serviceType: string;
  preferredDate: string;
  timeSlot: string;
  notes?: string;
  status: OrderStatus;
  createdAtLabel?: string;
}

export type EnquiryStatus = 'Pending' | 'Contacted' | 'Completed';

export interface QuoteEnquiryRecord {
  id: string;
  refCode: string;
  customerUid: string;
  customerName: string;
  phone: string;
  area: string;
  selectedModel: string;
  enquiryType:
    | 'Cash Quotation'
    | 'Leasing Plan'
    | 'Showroom Visit / Test Ride'
    | 'Genuine Parts & Service';
  notes?: string;
  status: EnquiryStatus;
  createdAtLabel?: string;
}

export interface CustomerReviewRecord {
  id: string;
  authorUid: string;
  reviewerName: string;
  town: string;
  vehicleModel: string;
  rating: number;
  comment: string;
  verified: boolean;
  createdAtLabel?: string;
  photo?: string;
}
