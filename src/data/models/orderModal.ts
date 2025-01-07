import { ProductItem } from '../models/product';

export interface OrderEntry {
  id: number;
  timePurchased: string;
  items: Array<ProductModalItem>;
}
interface ProductModalItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}
