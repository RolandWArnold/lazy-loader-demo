const scrollToElement = (selectedElement) => {
  if (!selectedElement || typeof selectedElement.scrollIntoView !== 'function') return;

  const { elementId, delay = 0, block = 'center' } = selectedElement;

  setTimeout(() => {
    const selectedElement = document.getElementById(elementId);

    selectedElement.scrollIntoView({
      block,
      behavior: 'smooth',
    });
  }, delay);
};

export default scrollToElement;
