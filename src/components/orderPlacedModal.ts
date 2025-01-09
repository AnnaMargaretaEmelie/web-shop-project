import { OrderEntry } from '../data/models/orderModal';
import { ProductModal } from '../data/models/productModal';
export const orderPlacedModal = (productModalList: OrderEntry) => {
  const orderModal = document.createElement('div') as HTMLDivElement;
  orderModal.classList.add(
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
  const totalPrice = productModalList?.items.reduce(
    (acc: number, item: ProductModal) => {
      return acc + item.price * item.quantity;
    },
    0
  );
  orderModal.innerHTML = `
    <div class="bg-slate-200 p-4 rounded-lg max-w-72 md:max-w-[900px]  max-h-[650px] md:max-h-[950px] overflow-auto shadow-md ">
    <svg class="checkmark " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/><path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>
      <h1 class="text-center text-2xl font-abril">Order Placed</h1>
        <p class="font-abril text-xl">Your order has been placed successfully!</p>
        <div class="font-jost"> Order number: ${productModalList?.id}</div>
        <div class="flex flex-col gap-1.5 overflow-y-auto">
          ${productModalList?.items
            .map((item: ProductModal) => {
              return `<div> <span class="border-b border-slate-400/70 mt-2">${item.title}</span> <br/> <span> $${item.price} x ${item.quantity} </span></div>`;
            })
            .join('')}
        </div>
        <p class="text-right">Total: $${Math.round(totalPrice)}</p>
        <p class="font-abril border-t mt-2 text-xl">Thank you for shopping with us!</p>
      <button class="font-abril bg-orange-300 border border-slate-800/50 shadow-md px-2 hover:border-slate-600/50 hover:bg-orange-400 mt-2" id="close-button">Close</button>
    </div>
  `;
  document.body.appendChild(orderModal);
  orderModal.querySelector('#close-button')?.addEventListener('click', () => {
    orderModal.remove();
  });
  orderModal.addEventListener('click', () => {
    orderModal.remove();
  });
};
