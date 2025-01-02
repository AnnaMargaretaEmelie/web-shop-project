import {
  hideDropdownMenu,
  showDropdownMenu,
} from './helpers/showAndHideDropdown';
import { ProductItem } from './data/models/product';
import { CartItem } from './data/models/product';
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
    productCard.addEventListener('click', () => {
      const productModal = document.createElement('div');
      productModal.classList.add(
        'fixed',
        'top-0',
        'left-0',
        'w-full',
        'h-full',
        'bg-black/50',
        'flex',
        'justify-center',
        'items-center',
        'z-50'
      );
      productModal.innerHTML = `
      <div class="bg-white p-4 rounded-lg max-w-72 md:max-w-[900px]  max-h-[650px] md:max-h-[950px]">
        <img src="${product.image}" alt="image of ${
        product.title
      }" class="max-h-60 md:max-h-[600px]  w-full" /> 
        <div class="border-b border-black/10 shadow-md w-full pl-2">${
          product.title || 'Title'
        }</div>
        <div class="w-full pl-2">${product.category || 'Category'}</div>
        <div class="w-full pl-2 my-1.5 max-h-44 md:max-h-full overflow-scroll md:overflow-visible">${
          product.description || 'Description'
        }</div>
        <div class="w-full pl-2">${product.price || 'Price'} kr </div>
        <button  class="bg-orange-500 text-slate-50 p-2 rounded-lg mt-2">Add to cart</button>
        <button  class="bg-red-500 text-slate-50 p-2 rounded-lg mt-2">Close</button>
      </div>
    `;
      document.body.appendChild(productModal);
      productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
          productModal.remove();
        }
      });
      productModal
        .querySelector('.bg-red-500')
        ?.addEventListener('click', () => {
          productModal.remove();
        });

      productModal
        .querySelector('.bg-orange-500')
        ?.addEventListener('click', () => {
          alert('Product added to cart');
          productModal.remove();
        });
    });
  });
};
getProductData.then((products) => {
  createProduct(products);
});


const overlay = document.getElementById('overlay')
const slideover = document.getElementById('slideover')

const openCart = () => { 
  //overlayen fungerar ej av okänd anledning men den får ligga här sålänge
  overlay?.classList.add("overlay_active");
  slideover?.classList.add("slideover_active");
}

const hideSlideOver = () => {
overlay?.classList.remove("overlay_active");
slideover?.classList.remove("slideover_active");
};

document.getElementById('cart-button')?.addEventListener('click', openCart)
document.getElementById("close-button")?.addEventListener('click', hideSlideOver)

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