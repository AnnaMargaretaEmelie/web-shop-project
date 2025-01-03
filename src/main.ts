import { ProductItem } from "./data/models/product";
import { CartItem } from "./data/models/product";
import {
  showNavDropdown,
  hideNavDropdown,
} from "./helpers/NavDropdownFunctions";
import { openCart, hideCart } from "./helpers/CartFunctions";
import { getProducts } from "./data/services/productService";
import { createProduct } from "./createProduct";
import { redirectTo } from "./helpers/redirectTo";
import { ProductModal } from "./data/models/productModal";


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
  const itemCountSpan = document.querySelector("#item-count");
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
  .getElementById("product-button")
  ?.addEventListener("mouseenter", showNavDropdown);
document
  .getElementById("product-button")
  ?.addEventListener("mouseleave", () => {
    setTimeout(() => {
      if (!document.getElementById("dropdown-menu")?.matches(":hover")) {
        hideNavDropdown();
      }
    }, 300);
  });

document
  .getElementById("dropdown-menu")
  ?.addEventListener("mouseenter", showNavDropdown);
document
  .getElementById("dropdown-menu")
  ?.addEventListener("mouseleave", hideNavDropdown);

getProductData.then((products) => {
  createProduct(products);
});

document.getElementById("product-button")?.addEventListener("click", () => {
  redirectTo("products.html");
});

//#region CheckoutForm
const form = document.getElementById("checkoutForm") as HTMLFormElement;

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const invalidFields = form.querySelectorAll(":invalid");
  const allFields = form.querySelectorAll("input, select");

  allFields.forEach((field) => {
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
    console.log("Form has errors.");
  }
});
//#endregion

//#region CartFunctions

document.getElementById("cart-button")?.addEventListener("click", openCart);
document.getElementById("close-button")?.addEventListener("click", hideCart);

function loadProductModalListFromLocalStorage() {
  const storedProductModalList = localStorage.getItem("productModalList");
  return storedProductModalList ? JSON.parse(storedProductModalList) : [];
}

export function saveProductModalListToLocalStorage() {
  console.log("saving to local storage", productModalList);
  localStorage.setItem("productModalList", JSON.stringify(productModalList));
}

function createCartElement() {
  const cartContainer = document.getElementById(
    "cartElement-container"
  ) as HTMLDivElement;
  cartContainer.innerHTML = "";

  productModalList.forEach((product) => {
    const productElement = document.createElement("div") as HTMLDivElement;

    productElement.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>$${product.price}</p>
      <input type="number" id="item-count" name="quantity" value="${product.quantity}" min="1" class="w-12 text-center border-t border-b border-gray-300">
      <p>Size:${product.size}</p>
      <button id="close-button"> ✖ </button>
      
    `;

    cartContainer.appendChild(productElement);
    const itemCountInput = productElement.querySelector(
      "#item-count"
    ) as HTMLInputElement;
    itemCountInput.addEventListener("change", () => {
      product.quantity = itemCountInput.value;
     
    });
  });
}

createCartElement();
//#end region
