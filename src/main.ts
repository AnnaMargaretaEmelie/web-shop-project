import {
  hideDropdownMenu,
  showDropdownMenu,
} from './helpers/NavDropdownFunctions';
import { openCart, hideCart } from './helpers/CartFunctions';
import { ProductItem } from './data/models/product';
import { getProducts } from './data/services/productService';
import { redirectTo } from './helpers/redirectTo';
const getProductData = getProducts();
let itemCount = 1;
export let productModalList: ProductModal[] = [];

export const setItemCount = (value: number) => {
  itemCount = value;
  updateItemCountDisplay();
};
export const getItemCount = () => itemCount;
const updateItemCountDisplay = () => {
  const itemCountSpan = document.querySelector('#item-count');
  if (itemCountSpan) {
    itemCountSpan.textContent = itemCount.toString();
  }
};
export const incrementItemCount = () => {
  itemCount++;

  updateItemCountDisplay();
};
export const decrementItemCount = () => {
  if (itemCount > 1) {
    itemCount--;
    updateItemCountDisplay();
  }
};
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

getProductData.then((products) => {
  createProduct(products);
});

document.getElementById('close-button')?.addEventListener('click', hideCart);
document.getElementById('cart-button')?.addEventListener('click', openCart);

document.getElementById('product-button')?.addEventListener('click', () => {
  redirectTo('products.html');
});

const overlay = document.getElementById('overlay');
const slideover = document.getElementById('slideover');

const openCart = () => {
  //overlayen fungerar ej av okänd anledning men den får ligga här sålänge
  overlay?.classList.add('overlay_active');
  slideover?.classList.add('slideover_active');
};

const hideSlideOver = () => {
  overlay?.classList.remove('overlay_active');
  slideover?.classList.remove('slideover_active');
};

document.getElementById('cart-button')?.addEventListener('click', openCart);
document
  .getElementById('close-button')
  ?.addEventListener('click', hideSlideOver);

//#region CheckoutForm
const form = document.getElementById('checkoutForm') as HTMLFormElement;

form?.addEventListener('submit', (e) => {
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
