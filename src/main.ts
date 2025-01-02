import {
  hideDropdownMenu,
  showDropdownMenu,
} from './helpers/showAndHideDropdown';
import { ProductItem } from './data/models/product';
import { CartItem } from './data/models/product';
} from './helpers/NavDropdownFunctions';
import { openCart, hideCart } from './helpers/CartFunctions';
import { getProducts } from './data/services/productService';
import { createProduct } from './createProduct';
import { redirectTo } from './helpers/redirectTo';
import { ProductModal } from './data/models/productModal';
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
document.getElementById('cart-button')?.addEventListener('click', openCart);
document.getElementById('close-button')?.addEventListener('click', hideCart);

document.getElementById('product-button')?.addEventListener('click', () => {
  redirectTo('products.html');
});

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

//#region CartFunctions

function saveCartToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
  const storedCart = localStorage.getItem("cart");
  return storedCart ? JSON.parse(storedCart) : [];
}


let products: ProductItem[] = [];
let cart: CartItem[] = loadCartFromLocalStorage();

function addItemToCart(productID: number) {
  const product = products.find(p => p.id === productID);
  if (!product) return;

  const cartIndex = cart.findIndex(c => c.id === productID);
  if (cartIndex > -1) {
    cart[cartIndex].quantity++;
  } else {
    cart.push({ ...product, quantity: 1});
  }
  saveCartToLocalStorage();
}

function removeItemFromCart(productId: number) {
  const itemIndex = cart.findIndex(item => item.id === productId);
  if (itemIndex > -1) {
    if (cart[itemIndex].quantity > 1) {
      cart[itemIndex].quantity--;
    } else {
      cart.splice(itemIndex, 1);
    }
  }
  saveCartToLocalStorage();
}

function calculateCartTotal(): number {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
//#end region
