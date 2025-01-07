import { ProductItem, CartItem } from './data/models/product';
import {
  showNavDropdown,
  hideNavDropdown,
} from './helpers/NavDropdownFunctions';
import { openCart, hideCart } from './helpers/CartFunctions';
import { getProducts } from './data/services/productService';
import { createProduct } from './createProduct';
import { redirectTo } from './helpers/redirectTo';
import { ProductModal } from './data/models/productModal';
import { orderPlacedModal } from './components/orderPlacedModal';
import { orderHistoryElement } from './components/orderHistoryElement';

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
      items: productModalList,
    };
    if (productModalList.length > 0) {
      orderList.push(newOrderEntry);
    }
    orderPlacedModal(newOrderEntry);
    localStorage.setItem('order', JSON.stringify(orderList));
    productModalList = [];
    localStorage.removeItem('productModalList');

    form.reset();
  } else {
    console.log('Form has errors.');
  }
});
//#endregion

//#region CartFunctions

document.getElementById('cart-button')?.addEventListener('click', openCart);
document.getElementById('close-button')?.addEventListener('click', hideCart);

function loadProductModalListFromLocalStorage() {
  const storedProductModalList = localStorage.getItem('productModalList');
  return storedProductModalList ? JSON.parse(storedProductModalList) : [];
}

export function saveProductModalListToLocalStorage() {
  console.log('saving to local storage', productModalList);
  localStorage.setItem('productModalList', JSON.stringify(productModalList));
}

const checkoutBtn = document.getElementById("checkoutBtn") as HTMLButtonElement;
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", ()=> { 
    redirectTo("checkout.html");
    });
}


function createCartElement() {
  const cartContainer = document.getElementById(
    'cartElement-container'
  ) as HTMLDivElement;
  cartContainer.innerHTML = '';

  productModalList.forEach((product) => {
    const productElement = document.createElement('div') as HTMLDivElement;
    productElement.classList.add('grid', 'grid-cols-3');

    productElement.innerHTML = `
      <img src="${product.image}" alt="${
      product.title
    }" class="col-span-1 h-auto" />
      <div class="col-span-1 flex flex-col">
      <h3>${product.title}</h3>
      <div>
      <input type="number" id="item-count" name="quantity" value="${
        product.quantity
      }" min="1" class="w-12 text-center border border-gray-300 rounded-lg h-7
      ">
      <select id="size-select" name="size" class="ml-2 p-1 border border-gray-300
       rounded-lg">
          <option value="small" ${
            product.size === 'small' ? 'selected' : ''
          }>Small</option>
          <option value="medium" ${
            product.size === 'medium' ? 'selected' : ''
          }>Medium</option>
          <option value="large" ${
            product.size === 'large' ? 'selected' : ''
          }>Large</option>
          <option value="large" ${
            product.size === 'x-large' ? 'selected' : ''
          }>X-large</option>
          <option value="large" ${
            product.size === 'xx-large' ? 'selected' : ''
          }>XX-large</option>
        </select>
        <div>
        </div>
        <div class="col-span-1 flex flex-col items-end">
      <button id="close-button"> ✖ </button>
      <p>$${product.price}</p>
      </div>
      
    `;

    cartContainer.appendChild(productElement);
    const itemCountInput = productElement.querySelector(
      '#item-count'
    ) as HTMLInputElement;
    itemCountInput.addEventListener('change', () => {
      product.quantity = itemCountInput.value;
    });
  });
}

createCartElement();
//#end region

document.getElementById('orderHistoryButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.remove('hidden');
  document.getElementById('checkout-summary')?.classList.add('hidden');
  document.getElementById('checkout-form-container')?.classList.add('hidden');
});

document.getElementById('checkoutButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.add('hidden');
  document.getElementById('checkout-summary')?.classList.remove('hidden');
  document
    .getElementById('checkout-form-container')
    ?.classList.remove('hidden');
});

orderHistoryElement();

document.getElementById('orderHistoryButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.remove('hidden');
  document.getElementById('checkout-summary')?.classList.add('hidden');
  document.getElementById('checkout-form-container')?.classList.add('hidden');
});

document.getElementById('checkoutButton')?.addEventListener('click', () => {
  document.getElementById('orderHistory')?.classList.add('hidden');
  document.getElementById('checkout-summary')?.classList.remove('hidden');
  document
    .getElementById('checkout-form-container')
    ?.classList.remove('hidden');
});

orderHistoryElement();

//#region Item display function

function removeProduct(index:number) {
  productModalList.splice(index, 1);
  saveProductModalListToLocalStorage();
  createCheckoutElement();
}

function createCheckoutElement() {

  const checkoutItemContainer = document.getElementById("orderSummaryContainer") as HTMLDivElement;
  //const checkoutItem = document.createElement("div");
  checkoutItemContainer.innerHTML = "";
  
  productModalList.forEach((product,index) => {
    const checkoutElement = document.createElement('div');
    checkoutElement.className = "grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-4 border-b border-gray-200 p-3";

    checkoutElement.innerHTML = `
      <img src="${product.image}" alt="${
      product.title
    }" class="w-16 h-16 ml-3 object-cover"/>
      <div class="font-medium">${product.title}<span>(${product.size})</span></div>
      <input type="number" value="${
        product.quantity
      }" id="item-count" class="w-12 text-center border border-gray-300 rounded-lg">
      <div class="font-medium">$${product.price}</div>
      <button class="hover:underline remove-button"> ✖ </button>
    `;

    checkoutItemContainer.appendChild(checkoutElement);

    const itemCountInput = checkoutElement.querySelector(
      '#item-count'
    ) as HTMLInputElement;
    itemCountInput.addEventListener('change', () => {
      product.quantity = itemCountInput.value;
      saveProductModalListToLocalStorage();
    });

    const removeButton = checkoutElement.querySelector(".remove-button") as HTMLButtonElement;
    removeButton.addEventListener("click", () => {
      removeProduct(index);
    }) 
})
}

createCheckoutElement();
//#end region