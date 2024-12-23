const showDropdownMenu = () => {
  document.getElementById("dropdown-menu")?.classList.remove("hidden");
};

const hideDropdownMenu = () => {
  document.getElementById("dropdown-menu")?.classList.add("hidden");
};

document.getElementById("product-button")?.addEventListener("mouseenter", showDropdownMenu);
document.getElementById("product-button")?.addEventListener("mouseleave", () => {
  setTimeout(() => {
    if (!document.getElementById("dropdown-menu")?.matches(":hover")) {
      hideDropdownMenu();
    }
  }, 300); 
});

document.getElementById("dropdown-menu")?.addEventListener("mouseenter", showDropdownMenu);
document.getElementById("dropdown-menu")?.addEventListener("mouseleave", hideDropdownMenu);
