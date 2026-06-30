export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: Review[];
  stock: number;
  featured?: boolean;
  discountPrice?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface ShippingDetails {
  name: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  items: CartItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingDetails: ShippingDetails;
}
