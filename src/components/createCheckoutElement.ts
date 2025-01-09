import { saveProductModalListToLocalStorage } from '../helpers/localStorageFunctions';
import { productModalList, removeProduct, calculateTotalPrice } from '../main';

export function createCheckoutElement() {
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
