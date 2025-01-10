 export const showNavDropdown = () => {
   document.getElementById("dropdown-menu")?.classList.remove("hidden");
};

 export const hideNavDropdown = () => {
   document.getElementById("dropdown-menu")?.classList.add("hidden");;
 };

 export const rotateArrow = () => {
   document.getElementById("arrow-down")?.classList.add("rotate-90");
 }

 export const rotateArrowBack = () => {
   document.getElementById("arrow-down")?.classList.remove("rotate-90");
 }
