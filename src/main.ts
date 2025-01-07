import { ProductItem } from './data/models/product';
import { CartItem } from './data/models/product';
import {
  showNavDropdown,
  hideNavDropdown,
} from './helpers/NavDropdownFunctions';
import { openCart, hideCart } from './helpers/CartFunctions';
import { getProducts } from './data/services/productService';
import { createProduct } from './createProduct';
import { redirectTo } from './helpers/redirectTo';
import { ProductModal } from './data/models/productModal';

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

document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseenter', showNavDropdown);
document
  .getElementById('dropdown-menu')
  ?.addEventListener('mouseleave', hideNavDropdown);

getProductData.then((products) => {
  createProduct(products);
});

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

function createCartElement() {
  const cartContainer = document.getElementById(
    'cartElement-container'
  ) as HTMLDivElement;
  cartContainer.innerHTML = '';

  productModalList.forEach((product) => {
    const productElement = document.createElement('div') as HTMLDivElement;
    productElement.classList.add(
      'flex',
      'justify-between',
      'items-center',
      'p-3',
      'md:w-full',
      'w-96',
      'h-[210px]',
      'border-b'
    );

    productElement.innerHTML = `
   <div class=" min-w-[150px] md:min-w-[200px] h-[200px]">
  <img src="${product.image}" alt="${
      product.title
    }" class="w-full h-full object-contain " />
</div>
<div class=" flex flex-col h-full w-full justify-between "> 
<div class=" gap-8 flex flex-col justify-between  w-full p-2">
  <div  >
    <h3>${product.title}</h3>
  </div>
  <div>
    <input
      type="number"
      id="item-count-${product.id}"
      name="quantity"
      value="${product.quantity}"
      min="1"
      class="w-12 text-center border border-gray-300 rounded-lg h-7"
    />
    <select
      id="size-select-${product.id}"
      name="size"
      class="ml-2 p-1 border border-gray-300 rounded-lg"
    >
      <option value="small" ${product.size === 'small' ? 'selected' : ''}>
        Small
      </option>
      <option value="medium" ${product.size === 'medium' ? 'selected' : ''}>
        Medium
      </option>
      <option value="large" ${product.size === 'large' ? 'selected' : ''}>
        Large
      </option>
      <option value="x-large" ${product.size === 'x-large' ? 'selected' : ''}>
        X-large
      </option>
      <option value="xx-large" ${product.size === 'xx-large' ? 'selected' : ''}>
        XX-large
      </option>
    </select>
  </div>
</div>
<div class=" flex justify-between items-center w-full p-2 ">
<p>$${product.price}</p>
  <button  id="close-button-${product.id}">✖</button>
</div>
</div>
    `;

    cartContainer.appendChild(productElement);
    const itemCountInput = productElement.querySelector(
      `#item-count-${product.id}`
    ) as HTMLInputElement;
    itemCountInput?.addEventListener('change', () => {
      product.quantity = parseInt(itemCountInput.value);
      saveProductModalListToLocalStorage();
    });

    const sizeSelect = productElement.querySelector(
      `#size-select-${product.id}`
    ) as HTMLSelectElement;
    sizeSelect.addEventListener('change', () => {
      product.size = sizeSelect.value;
      saveProductModalListToLocalStorage();
    });

    const closeButton = productElement.querySelector(
      `#close-button-${product.id}`
    ) as HTMLButtonElement;
    closeButton.addEventListener('click', () => {
      productModalList = productModalList.filter(
        (item) => item.id !== product.id
      );
      saveProductModalListToLocalStorage();
      createCartElement();
    });
  });
}

createCartElement();

document.getElementById('checkout-button')?.addEventListener('click', () => {
  redirectTo('checkout.html');
});
//#end region
