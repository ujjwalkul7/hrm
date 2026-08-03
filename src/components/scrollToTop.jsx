import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset window level scroll
    window.scrollTo(0, 0);

    // Reset layout containers scroll
    const scrollableContainers = document.querySelectorAll('.main, div[style*="overflow"]');
    scrollableContainers.forEach((container) => {
      container.scrollTop = 0;
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;