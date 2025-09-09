const capitalizeString = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/\b([\p{L}\p{N}])([\p{L}\p{N}]*)/gu, (_, a, b) => a.toUpperCase() + b);

export default capitalizeString;
