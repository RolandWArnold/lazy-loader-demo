// TODO: Implement alternate check for passed hex/rgb/word
// Color contrast formula credited to Mark Ransom on Stack Overflow
// https://stackoverflow.com/a/3943023

const generateColorContrast = (backgroundColor, threshold = 150) => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(backgroundColor);
  if (!m) return '#000'; // or throw
  const red = parseInt(m[1], 16);
  const green = parseInt(m[2], 16);
  const blue = parseInt(m[3], 16);
  return red * 0.299 + green * 0.587 + blue * 0.114 > threshold ? '#000' : '#fff';
};


export default generateColorContrast;
