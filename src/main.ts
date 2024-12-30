import {
  hideDropdownMenu,
  showDropdownMenu,
} from './helpers/showAndHideDropdown';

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

const createProduct = (
  //id: number, --- Lägg till id när Api:et är redo
  title: string,
  category: string,
  price: number,
  image: string
) => {
  const product = document.createElement('div');
  //  product.setAttribute('data-id', id); --- Lägg till id när Api:et är redo
  product.classList.add(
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
  product.innerHTML = `
    <img src="${image}" alt="image of ${title}" class="max-h-96 w-full" />
    <div class="border-b border-black/10 shadow-md w-full pl-2">${
      title || 'Title'
    }</div>
    <div class="w-full pl-2">${category || 'Category'}</div>
    <div class="w-full pl-2">${price || 'Price'} kr </div>
  `;
  return product;
};

const prodId = document.getElementById('card-container');
for (let i = 0; i < 10; i++) {
  prodId?.appendChild(
    createProduct(
      'Title',
      'Category',
      100 + i,
      'https://images.unsplash.com/photo-1734192279506-45e56af5575f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    )
  );
}

//#region CheckoutForm
const form = document.getElementById("checkoutForm") as HTMLFormElement;

form.addEventListener("submit", (e)=> {
  e.preventDefault();

  const invalidFields = form.querySelectorAll(":invalid");
  const allFields = form.querySelectorAll("input, select");

  allFields.forEach((field)=> {
    const inputField = field as HTMLInputElement;
    inputField.classList.remove("border-red-500");
    const error = inputField.nextElementSibling;
    if (error && error.classList.contains("error-message")) {
      error.remove();
    }
  });

  invalidFields.forEach((field) => {
    const inputField = field as HTMLInputElement;
    inputField.classList.add("border-red-500");

    const errorMessage = document.createElement("div");
    errorMessage.textContent = inputField.validationMessage;
    errorMessage.classList.add("error-message", "text-red-500", "text-sm");
    inputField.parentNode?.appendChild(errorMessage);
  });

  if (form.checkValidity()) {
    console.log("Form is valid! Sending data...");
    alert("Thank you for your order");
  } else {
    console.log("Form has errors.")
  };
});
//#endregion
