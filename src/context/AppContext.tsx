import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, CartItem, Order, Review, ShippingDetails } from '../types';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  promoCode: string;
  discountPercentage: number;
  applyPromoCode: (code: string) => boolean;
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  clearCart: () => void;
  checkout: (shippingDetails: ShippingDetails) => Order;
  addProduct: (product: Omit<Product, 'id' | 'reviews' | 'rating'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'AeroBuds Pro Wireless Earbuds',
    description: 'Next-generation wireless earbuds with active noise cancellation (ANC), custom-engineered spatial audio, and up to 30 hours of battery life with the charging case. Engineered with water-resistance for active lifestyles.',
    price: 149,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    stock: 25,
    featured: true,
    discountPrice: 129,
    reviews: [
      { id: 'rev-1', username: 'Alex M.', rating: 5, comment: 'Incredible sound staging! The ANC is surprisingly strong for earbuds.', date: '2026-06-15' },
      { id: 'rev-2', username: 'Sarah T.', rating: 4, comment: 'Very comfortable for running. Battery lasts a long time.', date: '2026-06-10' }
    ]
  },
  {
    id: 'prod-2',
    title: 'Nova Smartwatch Series 5',
    description: 'Stay connected and track your health with a sleek OLED display, continuous heart rate tracking, blood oxygen level monitoring, and multi-sport tracking. Waterproof up to 50 meters with 7 days of active battery.',
    price: 299,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    stock: 15,
    featured: true,
    reviews: [
      { id: 'rev-3', username: 'David K.', rating: 5, comment: 'The health metrics are extremely detailed. Highly recommend.', date: '2026-06-20' }
    ]
  },
  {
    id: 'prod-3',
    title: 'Summit Leather Backpack',
    description: 'Handcrafted from premium full-grain Italian leather, featuring a padded 15-inch laptop compartment, weather-resistant micro-linings, and ergonomic straps. The perfect companion for modern professionals and travelers alike.',
    price: 120,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    stock: 8,
    reviews: [
      { id: 'rev-4', username: 'Emma W.', rating: 5, comment: 'The quality of the leather is amazing. Smells wonderful and looks very professional.', date: '2026-06-18' }
    ]
  },
  {
    id: 'prod-4',
    title: 'Vanguard Wool Trench Coat',
    description: 'A timeless double-breasted trench coat tailored from an ultra-soft merino wool blend. Features windproof lining, structured lapels, and deep utility pockets to keep you warm and refined through cold weather.',
    price: 195,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    stock: 12,
    reviews: [
      { id: 'rev-5', username: 'John D.', rating: 4, comment: 'Excellent fit and keeps very warm. Sizing runs slightly large.', date: '2026-06-12' }
    ]
  },
  {
    id: 'prod-5',
    title: 'Solstice Gold Pendant',
    description: 'An exquisite 18k solid gold chain necklace featuring a brilliant-cut center diamond. Designed with minimalist aesthetics to layer beautifully or capture pure attention on its own.',
    price: 340,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    stock: 5,
    featured: true,
    reviews: [
      { id: 'rev-6', username: 'Lily P.', rating: 5, comment: 'Absolutely gorgeous! The diamond sparkles beautifully in light.', date: '2026-06-25' }
    ]
  },
  {
    id: 'prod-6',
    title: 'Lumina Smart Desk Lamp',
    description: 'Smart LED desk lamp featuring modular arm positioning, customizable light temperature ranges (2700K - 6500K), auto-dimming ambient light sensor, and integrated 15W Qi wireless charger at the base.',
    price: 89,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    rating: 4.3,
    stock: 30,
    reviews: []
  },
  {
    id: 'prod-7',
    title: 'Stratus Knit Sneakers',
    description: 'Engineered with a single-piece, lightweight breathable knit mesh upper. Features an active impact-cushioning EVA midsole and heavy-grip rubber soles for active running or daily city commuting.',
    price: 110,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    rating: 4.4,
    stock: 20,
    discountPrice: 95,
    reviews: [
      { id: 'rev-7', username: 'Mike R.', rating: 4, comment: 'Super light and great bounce. Ideal for jogging.', date: '2026-06-21' }
    ]
  },
  {
    id: 'prod-8',
    title: 'Chronos Minimalist Watch',
    description: 'Sleek, luxury-focused timepiece featuring an ultra-slim matte-black titanium alloy case, premium scratch-resistant sapphire crystal glass, and a genuine supple black leather strap.',
    price: 165,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    stock: 18,
    reviews: [
      { id: 'rev-8', username: 'Sophia N.', rating: 5, comment: 'Stunning minimalist design. Looks much more expensive than it is.', date: '2026-06-27' }
    ]
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Database states
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Promo Code state
  const [promoCode, setPromoCode] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState(0);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const applyPromoCode = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'SAVE20') {
      setPromoCode('SAVE20');
      setDiscountPercentage(20);
      return true;
    }
    return false;
  };

  const addToCart = (product: Product, quantity = 1, size?: string, color?: string) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const updateCartQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    setCart(prevCart =>
      prevCart.filter(
        item =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setDiscountPercentage(0);
  };

  const checkout = (shippingDetails: ShippingDetails): Order => {
    const totalBeforeDiscount = cart.reduce(
      (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );
    const finalTotal = totalBeforeDiscount * (1 - discountPercentage / 100);

    const newOrder: Order = {
      id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      total: Number(finalTotal.toFixed(2)),
      items: [...cart],
      status: 'pending',
      shippingDetails
    };

    // Deduct stock levels
    setProducts(prevProducts =>
      prevProducts.map(prod => {
        const cartMatch = cart.find(item => item.product.id === prod.id);
        if (cartMatch) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - cartMatch.quantity)
          };
        }
        return prod;
      })
    );

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  // Admin dashboard helpers
  const addProduct = (newProd: Omit<Product, 'id' | 'reviews' | 'rating'>) => {
    const product: Product = {
      ...newProd,
      id: `prod-${Math.floor(1000 + Math.random() * 9000)}`,
      rating: 5.0,
      reviews: []
    };
    setProducts(prev => [product, ...prev]);
  };

  const editProduct = (updatedProduct: Product) => {
    setProducts(prev =>
      prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addReview = (productId: string, newReview: Omit<Review, 'id' | 'date'>) => {
    const review: Review = {
      ...newReview,
      id: `rev-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0]
    };

    setProducts(prevProducts =>
      prevProducts.map(prod => {
        if (prod.id === productId) {
          const updatedReviews = [review, ...prod.reviews];
          const averageRating = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...prod,
            reviews: updatedReviews,
            rating: averageRating
          };
        }
        return prod;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        products,
        cart,
        orders,
        promoCode,
        discountPercentage,
        applyPromoCode,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        checkout,
        addProduct,
        editProduct,
        deleteProduct,
        addReview
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
