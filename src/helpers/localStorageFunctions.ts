import { productModalList } from '../main';

export function loadProductModalListFromLocalStorage() {
  const storedProductModalList = localStorage.getItem('productModalList');
  return storedProductModalList ? JSON.parse(storedProductModalList) : [];
}
export function saveProductModalListToLocalStorage() {
  console.log('saving to local storage', productModalList);
  localStorage.setItem('productModalList', JSON.stringify(productModalList));
}
