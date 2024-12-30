import {
  hideDropdownMenu,
  showDropdownMenu,
} from './helpers/showAndHideDropdown';
import { ProductItem } from './data/models/product';
import { getProducts } from './data/services/productService';
const getProductData = getProducts();
document
  .getElementById('product-button')
  ?.addEventListener('mouseenter', showDropdownMenu);
document
  .getElementById('product-button')
  ?.addEventListener('mouseleave', () => {
    setTimeout(() => {
      if (!document.getElementById('dropdown-menu')?.matches(':hover')) {
        hideDropdownMenu();
      }
    }, 300);
  });

document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseenter', showDropdownMenu);
document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseleave', hideDropdownMenu);

const createProduct = (product: ProductItem[]) => {
  product?.forEach((product) => {
    const productCard = document.createElement('div');
    productCard.setAttribute('data-id', product.id.toString());
    productCard.classList.add(
      'border',
      'flex',
      'flex-col',
      'items-center',
      'max-w-80',
      'xl:min-w-80',
      'bg-orange-500',
      'text-slate-50',
      'shadow-md',
      'hover:scale-105',
      'hover:border-orange-500',
      'transition-transform',
      'duration-300',
      'ease-in-out',
      'cursor-pointer'
    );
    productCard.innerHTML = `
    <img src="${product.image}" alt="image of ${
      product.title
    }" class="max-h-96 w-full" />
    <div class="border-b border-black/10 shadow-md w-full pl-2">${
      product.title || 'Title'
    }</div>
    <div class="w-full pl-2">${product.category || 'Category'}</div>
    <div class="w-full pl-2">${product.price || 'Price'} kr </div>
  `;
    document.getElementById('card-container')?.appendChild(productCard);
  });
};
getProductData.then((products) => {
  createProduct(products);
});

//#region CheckoutForm
const form = document.getElementById('checkoutForm') as HTMLFormElement;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const invalidFields = form.querySelectorAll(':invalid');
  const allFields = form.querySelectorAll('input, select');

  allFields.forEach((field) => {
    const inputField = field as HTMLInputElement;
    inputField.classList.remove('border-red-500');
    const error = inputField.nextElementSibling;
    if (error && error.classList.contains('error-message')) {
      error.remove();
    }
  });

  invalidFields.forEach((field) => {
    const inputField = field as HTMLInputElement;
    inputField.classList.add('border-red-500');

    const errorMessage = document.createElement('div');
    errorMessage.textContent = inputField.validationMessage;
    errorMessage.classList.add('error-message', 'text-red-500', 'text-sm');
    inputField.parentNode?.appendChild(errorMessage);
  });

  if (form.checkValidity()) {
    console.log('Form is valid! Sending data...');
    alert('Thank you for your order');
  } else {
    console.log('Form has errors.');
  }
});
//#endregion
