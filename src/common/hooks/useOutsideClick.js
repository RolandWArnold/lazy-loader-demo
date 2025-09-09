import { useEffect } from 'react';

const useOutsideClick = (ref, eventName, callback) => {
  const handler = (event) => {
    if (ref.current && !ref.current.contains(event.target)) callback();
  };
  useEffect(() => {
    document.addEventListener('click', handler, false);
    return () => document.removeEventListener('click', handler, false);
  }, [ref, callback]);
};


export default useOutsideClick;