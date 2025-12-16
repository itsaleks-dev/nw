import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const SCROLL_PERSIST_PATHS = ["/catalog", "/products"];

const isPersistedPath = (pathname: string) =>
  SCROLL_PERSIST_PATHS.some((p) => pathname.startsWith(p));

export function useScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const pathname = location.pathname;
    const prevPath = prevPathRef.current;

    if (prevPath && isPersistedPath(prevPath)) {
      history.replaceState(
        {
          ...(history.state ?? {}),
          __scrollY: window.scrollY,
        },
        ""
      );
    }

    const isPersisted = isPersistedPath(pathname);

    if (navigationType === "POP" && isPersisted && history.state?.__scrollY !== undefined) {
      requestAnimationFrame(() => {
        window.scrollTo({
          top: history.state.__scrollY,
          behavior: "auto",
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    prevPathRef.current = pathname;
  }, [location.pathname, navigationType]);
}
