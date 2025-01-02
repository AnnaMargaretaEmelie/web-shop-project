export interface ProductItem {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface CartItem extends ProductItem {
  quantity: number;
}
