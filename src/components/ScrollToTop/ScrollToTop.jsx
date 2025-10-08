import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // если есть hash (#skills, #projects) — ничего не делаем
    if (hash) return;

    // иначе скроллим страницу вверх при переходе на новую страницу
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
