import { ProductModal } from './productModal';

export interface OrderEntry {
  id: number;
  timePurchased: string;
  items: ProductModal[];
}
