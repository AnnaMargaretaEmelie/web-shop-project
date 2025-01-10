export const openCart = () => {
  document.getElementById('overlay')?.classList.add('overlay_active');
  document.getElementById('slideover')?.classList.add('slideover_active');
};

export const hideCart = () => {
  document.getElementById('overlay')?.classList.remove('overlay_active');
  document.getElementById('slideover')?.classList.remove('slideover_active');
};
