import { ProductItem } from '../models/product';

export const getProducts = async (): Promise<ProductItem[]> => {
  const menClothingFetch = fetch(
    "https://fakestoreapi.com/products/category/men's%20clothing"
  );
  const womenClothingFetch = fetch(
    "https://fakestoreapi.com/products/category/women's%20clothing"
  );

  const [menClothingResponse, womenClothingResponse] = await Promise.all([
    menClothingFetch,
    womenClothingFetch,
  ]);

  const menClothing: ProductItem[] = await menClothingResponse.json();
  const womenClothing: ProductItem[] = await womenClothingResponse.json();

  const allProducts = [...menClothing, ...womenClothing];

  return allProducts;
};
