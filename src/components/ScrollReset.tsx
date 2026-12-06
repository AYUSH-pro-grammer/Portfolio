import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// The main site scrolls inside .contentOFconter, which stays mounted between pages,
// so a new page would otherwise open at the previous page's scroll position.
export default function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.querySelector(".contentOFconter")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
