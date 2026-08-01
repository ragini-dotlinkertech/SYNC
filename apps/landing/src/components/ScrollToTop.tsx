import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** react-router-dom's BrowserRouter doesn't restore scroll position on navigation by default. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
