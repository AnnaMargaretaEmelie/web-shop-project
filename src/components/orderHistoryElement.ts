import { ProductModal } from '../data/models/productModal';
import { OrderEntry } from './../data/models/orderModal';
export const orderHistoryElement = () => {
  const orderHistoryContainer = document.getElementById(
    'orderHistoryContainer'
  ) as HTMLDivElement;
  orderHistoryContainer.innerHTML = '';
  const orderList = localStorage.getItem('order');
  const orderListArray: OrderEntry[] = orderList ? JSON.parse(orderList) : [];
  console.log(orderListArray);
  orderListArray.forEach((order: OrderEntry) => {
    const [date, time] = order.timePurchased.split('T');
    const formattedTime = time.slice(0, 5);
    const formattedDateTime = `${date} ${formattedTime}`;
    const orderElement = document.createElement('div') as HTMLDivElement;
    orderElement.classList.add('border', 'border-gray-300', 'p-2', 'mb-2');
    orderElement.innerHTML = `
      <h3>Order ID: ${order.id}</h3>
      <p>Time Purchased: ${formattedDateTime}</p>
      <ul>
    `;

    order.items.forEach((item: ProductModal) => {
      orderElement.innerHTML += `
        <li>${item.title} - ${item.quantity} - ${item.size}</li>
      `;
    });

    orderElement.innerHTML += '</ul>';
    orderHistoryContainer?.appendChild(orderElement);
  });
};
