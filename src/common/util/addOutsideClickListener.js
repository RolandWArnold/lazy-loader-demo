const addOutsideClickListener = listener => {
  document.addEventListener('click', listener, false);
};

export default addOutsideClickListener;