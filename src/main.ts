import {
  showNavDropdown,
  hideNavDropdown,
  rotateArrowBack,
  rotateArrow,
} from './helpers/NavDropdownFunctions';
import { getProducts } from './data/services/productService';
import { createProduct } from './components/createProduct';
import { redirectTo } from './helpers/redirectTo';
import { ProductModal } from './data/models/productModal';
import { orderPlacedModal } from './components/orderPlacedModal';
import {
  loadProductModalListFromLocalStorage,
  saveProductModalListToLocalStorage,
} from './helpers/localStorageFunctions';
import { createCartElement } from './components/createCartElement';
import { openCart, hideCart } from '../src/helpers/CartFunctions';
import { orderHistoryElement } from './components/orderHistoryElement';
import { createCheckoutElement } from './components/createCheckoutElement';
const getProductData = getProducts();
let itemCount = 1;
export let productModalList: ProductModal[] =
  loadProductModalListFromLocalStorage();
console.log(productModalList);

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
const productButton = document.getElementById('product-button');
const dropdownMenu = document.getElementById('dropdown-menu');

productButton?.addEventListener('mouseenter', () => {
  showNavDropdown();
  rotateArrow();
});

productButton?.addEventListener('mouseleave', () => {
  setTimeout(() => {
    if (!dropdownMenu?.matches(':hover')) {
      hideNavDropdown();
      rotateArrowBack();
    }
  }, 300);
});

dropdownMenu?.addEventListener('mouseleave', () => {
  hideNavDropdown();
  rotateArrowBack();
});

document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseenter', showNavDropdown);
document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseleave', hideNavDropdown);

getProductData.then((products) => {
  createProduct(products);
});

if (window.matchMedia('(max-width: 768px)').matches) {
  let navBarValueCheck: number = 0;

  document.getElementById('product-button')?.addEventListener('click', () => {
    if (navBarValueCheck === 0) {
      showNavDropdown();
      navBarValueCheck = 1;
    } else {
      hideNavDropdown();
      navBarValueCheck = 0;
    }
  });
} else {
  document
    .getElementById('product-button')
    ?.addEventListener('mouseenter', showNavDropdown);
  document
    .getElementById('product-button')
    ?.addEventListener('mouseleave', () => {
      setTimeout(() => {
        if (!document.getElementById('dropdown-menu')?.matches(':hover')) {
          hideNavDropdown();
        }
      }, 300);
    });
  document.getElementById('product-button')?.addEventListener('click', () => {
    redirectTo('products.html');
  });
}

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
    const existingOrder = localStorage.getItem('order');
    let orderList = existingOrder ? JSON.parse(existingOrder) : [];

    const newOrderEntry = {
      id: Date.now(),
      timePurchased: new Date().toISOString(),
      items: productModalList as ProductModal[],
    };
    if (productModalList.length > 0) {
      orderList.push(newOrderEntry);
    }
    orderPlacedModal(newOrderEntry);
    localStorage.setItem('order', JSON.stringify(orderList));
    productModalList = [];
    localStorage.removeItem('productModalList');
    createCheckoutElement();

    form.reset();
  } else {
    console.log('Form has errors.');
  }
});
document.getElementById('cart-button')?.addEventListener('click', openCart);
document
  .getElementById('cart-button')
  ?.addEventListener('click', createCartElement);
document.getElementById('close-button')?.addEventListener('click', hideCart);
document.getElementById('overlay')?.addEventListener('click', hideCart);
createCartElement();

export function calculateTotalPrice() {
  const totalPrice = productModalList.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
  return Math.ceil(totalPrice);
}
//#region Item display function

document.getElementById('orderHistoryButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.remove('hidden');
  document.getElementById('checkout-summary')?.classList.add('hidden');
  document.getElementById('checkout-form-container')?.classList.add('hidden');
  orderHistoryElement();
});
document.getElementById('checkoutButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.add('hidden');
  document.getElementById('checkout-summary')?.classList.remove('hidden');
  document
    .getElementById('checkout-form-container')
    ?.classList.remove('hidden');
});
document.getElementById('checkout-button')?.addEventListener('click', () => {
  redirectTo('checkout.html');
});

export function removeProduct(index: number) {
  productModalList.splice(index, 1);
  saveProductModalListToLocalStorage();
  createCheckoutElement();
}

createCheckoutElement();
//#end region

document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll(
    'product-link'
  ) as NodeListOf<HTMLAnchorElement>;
  links.forEach((link: HTMLAnchorElement) => {
    if (link.href.includes(currentPath)) {
      link.classList.add('active-link');
    }
    link.addEventListener('click', () => {
      links.forEach((l: HTMLAnchorElement) =>
        l.classList.remove('active-link')
      );
      link.classList.add('active-link');
    });
  });
});
