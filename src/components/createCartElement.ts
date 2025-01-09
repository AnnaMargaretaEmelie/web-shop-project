import { ProductModal } from '../data/models/productModal';
import { saveProductModalListToLocalStorage } from '../helpers/localStorageFunctions';
import { productModalList, calculateTotalPrice } from '../main';

export function createCartElement() {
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
