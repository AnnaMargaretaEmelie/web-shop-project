const showDropdownMenu = () => {
  document.getElementById('dropdown-menu')?.classList.remove('hidden');
};

const hideDropdownMenu = () => {
  document.getElementById('dropdown-menu')?.classList.add('hidden');
};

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
  description: string,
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
    'shadow-md'
  );
  product.innerHTML = `
    <img src="${image}" alt="image of ${title}" class="max-h-96 w-full" />
    <div class="border-b border-black/20 w-full text-center">${
      title || 'Title'
    }</div>
    <div class="w-full text-center">${category || 'Category'}</div>
    <div class="w-full text-center">${description || 'Price'}</div>
    <div class="w-full text-center">${price || 'Price'}</div>
    <button class="border-2 border-black mb-2 mt-1 px-2">Add to cart</button>
  `;
  return product;
};

const prodId = document.getElementById('card-container');
for (let i = 0; i < 10; i++) {
  prodId?.appendChild(
    createProduct(
      'Title',
      'Category',
      'Description',
      100 + i,
      'https://images.unsplash.com/photo-1734192279506-45e56af5575f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    )
  );
}
