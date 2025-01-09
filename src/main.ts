import {
  showNavDropdown,
  hideNavDropdown,
  rotateArrowBack,
  rotateArrow,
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
      items: productModalList,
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
//#endregion

//#region CartFunctions

document.getElementById('cart-button')?.addEventListener('click', openCart);
document
  .getElementById('cart-button')
  ?.addEventListener('click', createCartElement);
document.getElementById('close-button')?.addEventListener('click', hideCart);
document.getElementById('overlay')?.addEventListener('click', hideCart);

function loadProductModalListFromLocalStorage() {
  const storedProductModalList = localStorage.getItem('productModalList');
  return storedProductModalList ? JSON.parse(storedProductModalList) : [];
}

export function saveProductModalListToLocalStorage() {
  console.log('saving to local storage', productModalList);
  localStorage.setItem('productModalList', JSON.stringify(productModalList));
}

document.getElementById('checkout-button')?.addEventListener('click', () => {
  redirectTo('checkout.html');
});

function createCartElement() {
  const cartContainer = document.getElementById(
    'cartElement-container'
  ) as HTMLDivElement;
  cartContainer.innerHTML = '';

  if (productModalList.length === 0) {
    const emptyMessage = document.createElement('div');
    emptyMessage.classList.add('text-center');
    emptyMessage.innerText = 'Your cart is empty';
    cartContainer.appendChild(emptyMessage);
    return;
  }

  productModalList.forEach((product: ProductModal) => {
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
      product.quantity = parseInt(itemCountInput.value, 10);
      saveProductModalListToLocalStorage();
    });

    const sizeSelect = productElement.querySelector(
      `#size-select-${product.id}`
    ) as HTMLSelectElement;
    sizeSelect.addEventListener('change', () => {
      const newSize = sizeSelect.value;
      const existingProductIndex = productModalList.findIndex(
        (p) => p.id === product.id && p.size === newSize
      );
      if (existingProductIndex !== -1) {
        productModalList[existingProductIndex].quantity += product.quantity;
        const currentIndex = productModalList.findIndex(
          (p) => p.id === product.id && p.size === product.size
        );
        if (currentIndex !== -1) {
          productModalList.splice(currentIndex, 1);
        }
      } else {
        product.size = newSize;
      }
      saveProductModalListToLocalStorage();
      createCartElement();
    });

    const closeButton = productElement.querySelector(
      `#close-button-${product.id}`
    ) as HTMLButtonElement;
    closeButton.addEventListener('click', () => {
      const index = productModalList.findIndex(
        (p) =>
          p.id === product.id &&
          p.size === product.size &&
          p.quantity === product.quantity
      );
      if (index !== -1) {
        console.log('removing product', product);
        console.log(index + ' removed');
        productModalList.splice(index, 1);
        saveProductModalListToLocalStorage();
        createCartElement();
      }
    });
  });

  const totalPrice = calculateTotalPrice();
  const totalPriceElement = document.getElementById(
    'totalPrice-container'
  ) as HTMLDivElement;
  if (totalPriceElement) {
    totalPriceElement.innerHTML = `<p>Total:</p>
                                 <p>$${totalPrice}</p>`;
  }
}

createCartElement();

//Vet inte riktigt vart denna funktionen skall användas dock
export function checkingExistingProduct(product: ProductModal) {
  const existingProduct = productModalList.find(
    (item) => item.id === product.id && item.size === product.size
  );

  if (existingProduct) {
    existingProduct.quantity += product.quantity;
  } else {
    productModalList.push(product);
  }

  saveProductModalListToLocalStorage();
  createCartElement();
}

function calculateTotalPrice() {
  const totalPrice = productModalList.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
  return Math.ceil(totalPrice);
}
//#end region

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

//#region Item display function

function removeProduct(index: number) {
  productModalList.splice(index, 1);
  saveProductModalListToLocalStorage();
  createCheckoutElement();
}

function createCheckoutElement() {
  const checkoutItemContainer = document.getElementById(
    'orderSummaryContainer'
  ) as HTMLDivElement;
  checkoutItemContainer ? (checkoutItemContainer.innerHTML = '') : ';';

  productModalList?.forEach((product, index) => {
    const checkoutElement = document.createElement('div');
    checkoutElement.className =
      'grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-4 border-b border-gray-200 p-3';

    checkoutElement.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="w-20 h-20 ml-3 object-contain border"/>
      <div class="font-medium">${product.title}<span>(${product.size})</span></div>
      <input type="number" value="${product.quantity}" id="item-count" class="w-12 text-center border border-gray-300 rounded-lg">
      <div class="font-medium">$${product.price}</div>
      <button class="hover:underline remove-button"> ✖ </button>
    `;

    checkoutItemContainer?.appendChild(checkoutElement);

    const itemCountInput = checkoutElement.querySelector(
      '#item-count'
    ) as HTMLInputElement;
    itemCountInput.addEventListener('change', () => {
      product.quantity = itemCountInput.valueAsNumber;
      saveProductModalListToLocalStorage();
      createCheckoutElement();
    });

    const removeButton = checkoutElement.querySelector(
      '.remove-button'
    ) as HTMLButtonElement;
    removeButton.addEventListener('click', () => {
      removeProduct(index);
    });
  });
  const divider = document.createElement('div');
  divider.className = 'w-full h-0.5 bg-stone-400 my-3';

  checkoutItemContainer?.appendChild(divider);

  const totalElement = document.createElement('div');
  totalElement.className =
    'grid grid-cols-[1fr_auto] items-center p-5 font-bold text-lg';
  const totalPrice = calculateTotalPrice();
  totalElement.innerHTML = `<span>Total:</span><span>$ ${totalPrice}</span>`;

  checkoutItemContainer?.appendChild(totalElement);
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
