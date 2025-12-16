export enum ScreenName {
  HOME = 'HOME',
  MENU = 'MENU',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CART = 'CART',
  ABOUT = 'ABOUT',
  HOW_IT_WORKS = 'HOW_IT_WORKS',
  CONTACT = 'CONTACT',
  LANDING = 'LANDING'
}

export interface MenuItem {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  weight: string;
  calories?: number;
  tags?: string[];
  category: 'traditional' | 'protein' | 'detox' | 'lowcarb';
  isBestSeller?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
