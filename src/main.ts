import {
  hideDropdownMenu,
  showDropdownMenu,
} from "./helpers/NavDropdownFunctions";
import { openCart, hideCart } from "./helpers/CartFunctions";
import { ProductItem } from "./data/models/product";
import { getProducts } from "./data/services/productService";
import { redirectTo } from "./helpers/redirectTo";
const getProductData = getProducts();
document
  .getElementById("product-button")
  ?.addEventListener("mouseenter", showDropdownMenu);
document
  .getElementById("product-button")
  ?.addEventListener("mouseleave", () => {
    setTimeout(() => {
      if (!document.getElementById("dropdown-menu")?.matches(":hover")) {
        hideDropdownMenu();
      }
    }, 300);
  });

document
  .getElementById("dropdown-menu")
  ?.addEventListener("mouseenter", showDropdownMenu);
document
  .getElementById("dropdown-menu")
  ?.addEventListener("mouseleave", hideDropdownMenu);

const createProduct = (product: ProductItem[]) => {
  product?.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.setAttribute("data-id", product.id.toString());
    productCard.classList.add(
      "border",
      "flex",
      "flex-col",
      "items-center",
      "max-w-80",
      "xl:min-w-80",
      "bg-orange-500",
      "text-slate-50",
      "shadow-md",
      "hover:scale-105",
      "hover:border-orange-500",
      "transition-transform",
      "duration-300",
      "ease-in-out",
      "cursor-pointer"
    );
    productCard.innerHTML = `
    <img src="${product.image}" alt="image of ${
      product.title
    }" class="max-h-96 w-full" />
    <div class="border-b border-black/10 shadow-md w-full pl-2">${
      product.title || "Title"
    }</div>
    <div class="w-full pl-2">${product.category || "Category"}</div>
    <div class="w-full pl-2">${product.price || "Price"} kr </div>
  `;
    document.getElementById("card-container")?.appendChild(productCard);
  });
};
getProductData.then((products) => {
  createProduct(products);
});

document.getElementById("cart-button")?.addEventListener("click", openCart);
document.getElementById("close-button")?.addEventListener("click", hideCart);

document.getElementById("product-button")?.addEventListener("click", () => {
  redirectTo("products.html");
});



