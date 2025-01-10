import { ProductItem } from '../data/models/product';
import {
  incrementItemCount,
  decrementItemCount,
  productModalList,
  setItemCount,
  getItemCount,
} from '../main';
import { ProductModal } from '../data/models/productModal';
import { saveProductModalListToLocalStorage } from '../helpers/localStorageFunctions';

export const createProduct = (product: ProductItem[]) => {
  product?.forEach((product) => {
    const productCard = document.createElement('div');
    productCard.setAttribute('data-id', product.id.toString());
    productCard.classList.add(
      'border',
      'flex',
      'flex-col',
      'items-center',
      'max-w-80',
      'w-80',
      'h-[500px]',
      'xl:min-w-80',
      'background-color',
      'text-slate-50',
      'shadow-md',
      'hover:scale-105',
      'hover-border-beige',
      'transition-transform',
      'duration-300',
      'ease-in-out',
      'cursor-pointer',
      'gap-[5px]',
      'custom-text-color'
    );
    productCard.innerHTML = `
    <img src="${product.image}" alt="image of ${
      product.title
    }" class="h-96 w-full " />
    <div class="w-full pl-2 truncate-title font-bold">${
      product.title || 'Title'
    }</div>
  <div class="w-full flex justify-end mt-2">
   <div class="w-full pl-2">$${product.price || 'Price'}</div>
   <div class="mr-3">
   <div class="border dark-border-color dark-background-color rounded-full p-2 hover-background-color hover-border-beige transition-transform">
 <img
    src="/src/assets/shopping_bag-white.svg"
    alt="Shopping cart"
    class=" w-8 h-6"
    id="cart-icon"
  />
</div>
</div>
  </div>
  `;
    document.getElementById('card-container')?.appendChild(productCard);
    const cartIcon = productCard.querySelector(`#cart-icon`);
    cartIcon?.addEventListener('mouseenter', () => {
      cartIcon.setAttribute('src', '/src/assets/shopping_bag.svg');
    });
    cartIcon?.addEventListener('mouseleave', () => {
      cartIcon.setAttribute('src', '/src/assets/shopping_bag-white.svg');
    });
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
      }" class="max-h-60 md:max-h-[450px]  w-full  object-contain" /> 
        <div class="w-full pl-2 font-bold">${product.title || 'Title'}</div>
        <div class="w-full pl-2 my-1.5 max-h-24 2xl:max-h-full overflow-auto">${
          product.description || 'Description'
        }</div>
        <div class="w-full pl-2">$${product.price || 'Price'}</div>
        <div class="select-size flex" >
            <input type="radio" name="s-size" id="small" checked/>
            <input type="radio" name="s-size" id="medium" />
            <input type="radio" name="s-size" id="large" />
            <input type="radio" name="s-size" id="x-large" />
            <input type="radio" name="s-size" id="xx-large" />
            <label class="item-size-label" for="small">S</label>
            <label class="item-size-label" for="medium">M</label>
            <label class="item-size-label" for="large">L</label>
            <label class="item-size-label" for="x-large">XL</label>
            <label class="item-size-label" for="xx-large">XXL</label>
        </div>
        <button id="decrement-item-count-btn" class="text-2xl">-</button>
        <span id="item-count" class="text-2xl">${getItemCount()}</span>
        <button id="increment-item-count-btn" class="text-2xl">+</button>
        

        <button  class="bg-customDark text-slate-50 p-2 rounded-lg mt-2" id="add-to-cart-btn">Add to cart</button>
        <button  class="bg-customDark text-slate-50 p-2 rounded-lg mt-2" id="close-product-btn">Close</button>
      </div>
    `;
      productModal
        .querySelector('#increment-item-count-btn')
        ?.addEventListener('click', () => {
          incrementItemCount();
        });
      productModal
        .querySelector('#decrement-item-count-btn')
        ?.addEventListener('click', decrementItemCount);
      document.body.appendChild(productModal);
      productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
          setItemCount(1);
          productModal.remove();
        }
      });

      productModal
        .querySelector('#close-product-btn')
        ?.addEventListener('click', () => {
          setItemCount(1);
          productModal.remove();
        });

      productModal
        .querySelector('#add-to-cart-btn')
        ?.addEventListener('click', () => {
          const quantity = parseInt(getItemCount().toString(), 10);
          const selectedSize = document.querySelector(
            'input[name="s-size"]:checked'
          )?.id;
          const existingProductIndex = productModalList.findIndex(
            (p) => p.id === product.id.toString() && p.size === selectedSize
          );
          if (existingProductIndex !== -1) {
            productModalList[existingProductIndex].quantity += quantity;
          } else {
            productModalList.push({
              id: product.id.toString(),
              title: product.title,
              price: product.price,
              description: product.description,
              image: product.image,
              quantity: quantity,
              size: selectedSize,
            } as ProductModal);
          }
          saveProductModalListToLocalStorage();
          console.log(productModalList);
          setItemCount(1);
          productModal.remove();
        });
    });
  });
};
