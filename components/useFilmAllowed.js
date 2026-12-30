import { useEffect, useState } from 'react';

/** False until we know the visitor hasn't asked for reduced motion or reduced data. */
export default function useFilmAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowed(!query.matches && !navigator.connection?.saveData);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return allowed;
}
