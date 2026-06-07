import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  // useLocation permet de savoir sur quelle URL on se trouve
  const { pathname } = useLocation();

  useEffect(() => {
    // Dès que le chemin (l'URL) change, on remonte en haut de l'écran instantanément
    window.scrollTo(0, 0);
  }, [pathname]);

  // Ce composant ne doit rien afficher visuellement, il renvoie donc du vide
  return null;
}