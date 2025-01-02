import { ProductItem } from '../models/product';

export const getProducts = async (): Promise<ProductItem[]> => {
  document.getElementsByClassName('spinner')[0]?.classList.remove('hidden');

  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');

  const baseUrl = 'https://fakestoreapi.com/products';

  let products: ProductItem[] = [];

  try {
    if (category) {
      const categoryResponse = await fetch(`${baseUrl}/category/${category}`);
      products = await categoryResponse.json();
    } else {
      const [menClothingResponse, womenClothingResponse] = await Promise.all([
        fetch(`${baseUrl}/category/men's%20clothing`),
        fetch(`${baseUrl}/category/women's%20clothing`),
      ]);

      const menClothing: ProductItem[] = await menClothingResponse.json();
      const womenClothing: ProductItem[] = await womenClothingResponse.json();
      products = [...menClothing, ...womenClothing];
    }
  } catch (error) {
    console.error('Failed to fetch products:', error);
  } finally {
    document.getElementsByClassName('spinner')[0]?.classList.add('hidden');
  }

  return products;
};
