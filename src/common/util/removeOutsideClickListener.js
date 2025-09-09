const removeOutsideClickListener = (listener) => {
  document.removeEventListener('click', listener, false);
}

export default removeOutsideClickListener;
